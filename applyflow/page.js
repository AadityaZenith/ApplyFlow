(() => {
  let records = [];
  let done = [];

  const txt = e => (e ? (e.innerText || e.textContent || '').trim().slice(0, 180) : '');
  const cleanNorm = s => String(s || '').toLowerCase().replace(/[^\p{L}\p{M}\p{N}]+/gu, ' ').trim();

  const CONSENT_RX = /\b(terms|privacy|consent|agree|declaration|confirm|acknowledge|policy|gdpr|newsletter|marketing|subscribe|robot|human)\b/i;
  const SENSITIVE_RX = /\b(otp|captcha|password|passcode|aadhaar|aadhar|pan|cvv|cvc|card\s*number|ssn|secret)\b/i;

  const MONTHS = {
    jan: '01', january: '01', feb: '02', february: '02', mar: '03', march: '03',
    apr: '04', april: '04', may: '05', jun: '06', june: '06',
    jul: '07', july: '07', aug: '08', august: '08', sep: '09', sept: '09', september: '09',
    oct: '10', october: '10', nov: '11', november: '11', dec: '12', december: '12'
  };

  const ALIAS_GROUPS = [
    ['bachelor of technology', 'b tech', 'btech', 'b e', 'be'],
    ['master of technology', 'm tech', 'mtech'],
    ['bachelor of computer applications', 'bca'],
    ['master of computer applications', 'mca'],
    ['bachelor of science', 'b sc', 'bsc'],
    ['cbse', 'central board of secondary education'],
    ['icse', 'indian certificate of secondary education'],
    ['remote', 'work from home', 'wfh'],
    ['on site', 'onsite', 'in office', 'office'],
    ['india', 'in', 'india 91'],
    ['yes', 'true', 'y', 'available', 'immediate'],
    ['no', 'false', 'n']
  ];

  function sameAlias(a, b) {
    if (!a || !b) return false;
    if (a === b) return true;
    return ALIAS_GROUPS.some(g => g.includes(a) && g.includes(b));
  }

  function findBestOption(options, rawValue) {
    const val = String(rawValue || '').trim();
    if (!val) return null;
    const vl = val.toLowerCase();
    const vn = cleanNorm(val);

    for (const o of options) {
      if (o.disabled) continue;
      if (o.text.trim().toLowerCase() === vl || String(o.value ?? '').trim().toLowerCase() === vl) return o;
    }
    for (const o of options) {
      if (o.disabled || o.isPlaceholder) continue;
      const on = cleanNorm(o.text);
      if (on === vn || sameAlias(on, vn)) return o;
    }
    const partial = options.filter(o => {
      if (o.disabled || o.isPlaceholder) return false;
      const on = cleanNorm(o.text);
      return on && vn && (on.includes(vn) || (on.length >= 2 && vn.includes(on)));
    });
    return partial.length === 1 ? partial[0] : null;
  }

  function formatDateValue(raw, targetType) {
    const s = String(raw || '').trim();
    if (!s || /^(present|current|ongoing)$/i.test(s)) return null;
    if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return targetType === 'month' ? s.slice(0, 7) : s;
    if (/^\d{4}-\d{2}$/.test(s)) return targetType === 'month' ? s : `${s}-01`;
    const m = s.match(/^([A-Za-z]+)\.?\s+(\d{4})$/);
    if (m && MONTHS[m[1].toLowerCase()]) {
      const mm = MONTHS[m[1].toLowerCase()];
      return targetType === 'month' ? `${m[2]}-${mm}` : `${m[2]}-${mm}-01`;
    }
    const my = s.match(/^(\d{1,2})[/-](\d{4})$/);
    if (my) {
      const mm = my[1].padStart(2, '0');
      return targetType === 'month' ? `${my[2]}-${mm}` : `${my[2]}-${mm}-01`;
    }
    if (/^\d{4}$/.test(s)) return targetType === 'month' ? `${s}-01` : `${s}-01-01`;
    return s;
  }

  const label = e => {
    const root = e.getRootNode();
    const byId = e.getAttribute('aria-labelledby')?.split(/\s+/).map(id => txt(root.getElementById(id))).filter(Boolean).join(' ').trim();
    if (byId) return byId;
    if (e.labels?.[0]) return txt(e.labels[0]);
    const aria = e.getAttribute('aria-label');
    if (aria) return aria.trim();
    const gForm = e.closest('[role=listitem]')?.querySelector('[role=heading]');
    if (gForm) return txt(gForm);
    const wrap = e.closest('.field,.form-group,.form-field,.af-field,td');
    if (wrap) {
      const lEl = wrap.querySelector('label,.field-label,.label,legend');
      if (lEl && !lEl.contains(e)) return txt(lEl);
      if (lEl && lEl.contains(e)) {
        const clone = lEl.cloneNode(true);
        clone.querySelectorAll('input,select,textarea,button').forEach(x => x.remove());
        const t = clone.textContent.trim();
        if (t) return t;
      }
    }
    const prev = e.previousElementSibling;
    if (prev && /^(LABEL|SPAN|DIV|P|STRONG)$/.test(prev.tagName)) {
      const t = txt(prev);
      if (t && t.length < 100) return t;
    }
    return e.placeholder || e.name || '';
  };

  const all = r => [...r.querySelectorAll('*')].flatMap(e => [e, ...(e.shadowRoot ? all(e.shadowRoot) : [])]);

  const isVisible = e => {
    try {
      return e.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true }) && e.getBoundingClientRect().width > 5;
    } catch {
      const rect = e.getBoundingClientRect();
      return rect.width > 5 && rect.height > 5;
    }
  };

  const isSafe = e => {
    if (e.disabled || e.readOnly) return false;
    if (/hidden|password|file|submit|button|reset|image|search/.test(e.type || '')) return false;
    if (!isVisible(e)) return false;
    if (/one-time|cc-|password/.test(e.autocomplete || '')) return false;
    const ctx = `${label(e)} ${e.name || ''} ${e.id || ''}`;
    if (SENSITIVE_RX.test(ctx)) return false;
    return true;
  };

  function getContainerContext(e) {
    const containers = [];
    let cur = e.parentElement;
    while (cur && cur !== document.body) {
      if (cur.matches('fieldset,section,[data-section],.section,.form-section,.repeat-item,.exp-item,.proj-item,[role=group],[role=region]')) {
        containers.push(cur);
      }
      cur = cur.parentElement;
    }
    const headings = [];
    let primaryContainer = null;
    for (const c of containers) {
      const h = c.querySelector(':scope > legend, :scope > h1, :scope > h2, :scope > h3, :scope > h4, :scope > .section-title, :scope > .card-header h3, :scope > header h3, :scope > [role=heading]');
      const ht = txt(h);
      if (ht) {
        headings.unshift(ht);
        if (!primaryContainer) primaryContainer = c;
      }
    }
    const section = headings.join(' > ');
    return { section, primaryContainer };
  }

  function assignSectionIndices(items) {
    const groupOrder = new Map();
    for (const item of items) {
      if (!item.container) continue;
      const sn = cleanNorm(item.section);
      let kind = '';
      if (/\b(experience|internship|employment|work history)\b/.test(sn)) kind = 'exp';
      else if (/\bproject\b/.test(sn)) kind = 'proj';
      if (!kind) continue;
      if (!groupOrder.has(kind)) groupOrder.set(kind, []);
      const list = groupOrder.get(kind);
      let idx = list.indexOf(item.container);
      if (idx === -1) {
        idx = list.length;
        list.push(item.container);
      }
      item.sectionIndex = idx;
    }
  }

  function setNativeValue(e, v) {
    const proto = e.tagName === 'TEXTAREA'
      ? HTMLTextAreaElement.prototype
      : e.tagName === 'SELECT'
        ? HTMLSelectElement.prototype
        : HTMLInputElement.prototype;
    const desc = Object.getOwnPropertyDescriptor(proto, 'value');
    e.focus();
    if (desc?.set) desc.set.call(e, v);
    else e.value = v;
    e.dispatchEvent(new Event('input', { bubbles: true }));
    e.dispatchEvent(new Event('change', { bubbles: true }));
    e.blur();
  }

  function pulseHighlight(e) {
    if (!e?.style) return;
    const prevOutline = e.style.outline;
    const prevOffset = e.style.outlineOffset;
    e.style.outline = '2px solid #10b981';
    e.style.outlineOffset = '2px';
    setTimeout(() => {
      if (e.isConnected) {
        e.style.outline = prevOutline;
        e.style.outlineOffset = prevOffset;
      }
    }, 1800);
  }

  function radioGroupLabel(radios) {
    const first = radios[0];
    const rg = first.closest('fieldset,[role=radiogroup],[role=listitem],.field,.form-group');
    if (rg) {
      const h = rg.querySelector('legend,[role=heading],.field-label,.label');
      if (h) return txt(h);
      const aria = rg.getAttribute('aria-label');
      if (aria) return aria.trim();
    }
    return first.name || label(first);
  }

  function optionLabelForControl(ctrl) {
    const wrap = ctrl.closest('label');
    if (wrap) {
      const clone = wrap.cloneNode(true);
      clone.querySelectorAll('input').forEach(x => x.remove());
      const t = clone.textContent.trim();
      if (t) return t;
    }
    if (ctrl.labels?.[0]) return txt(ctrl.labels[0]);
    return ctrl.getAttribute('aria-label') || ctrl.value || '';
  }

  window.__af = {
    scan() {
      records = [];
      const docEls = all(document);
      const seenRadios = new Set();
      const seenCheckboxes = new Set();

      for (const e of docEls) {
        if (e.matches('input[type=radio]') && !seenRadios.has(e)) {
          if (!isSafe(e)) continue;
          const root = e.getRootNode();
          const group = e.name
            ? [...root.querySelectorAll(`input[type=radio][name="${CSS.escape(e.name)}"]`)].filter(isSafe)
            : [e];
          group.forEach(r => seenRadios.add(r));
          const { section, primaryContainer } = getContainerContext(e);
          const qLabel = radioGroupLabel(group);
          if (SENSITIVE_RX.test(qLabel)) continue;
          const checked = group.find(r => r.checked);
          records.push({
            kind: 'radio-group',
            el: group[0],
            els: group,
            container: primaryContainer,
            meta: {
              i: records.length,
              label: qLabel,
              name: e.name,
              id: e.id,
              placeholder: '',
              type: 'radio',
              autocomplete: '',
              section,
              filled: !!checked,
              options: group.map(r => optionLabelForControl(r))
            }
          });
          continue;
        }

        if (e.matches('[role=radiogroup]') && isVisible(e)) {
          const items = [...e.querySelectorAll('[role=radio]')].filter(isVisible);
          if (!items.length) continue;
          const { section, primaryContainer } = getContainerContext(e);
          const qLabel = e.getAttribute('aria-label') || txt(e.closest('[role=listitem]')?.querySelector('[role=heading]')) || label(e);
          if (SENSITIVE_RX.test(qLabel)) continue;
          const checked = items.find(r => r.getAttribute('aria-checked') === 'true');
          records.push({
            kind: 'aria-radiogroup',
            el: e,
            els: items,
            container: primaryContainer,
            meta: {
              i: records.length,
              label: qLabel,
              name: '',
              id: e.id,
              placeholder: '',
              type: 'radio',
              autocomplete: '',
              section,
              filled: !!checked,
              options: items.map(r => r.getAttribute('aria-label') || txt(r))
            }
          });
          continue;
        }

        if (e.matches('input[type=checkbox]') && !seenCheckboxes.has(e)) {
          if (!isSafe(e)) continue;
          const groupBox = e.closest('fieldset,[role=group],.checkbox-group');
          const siblings = groupBox ? [...groupBox.querySelectorAll('input[type=checkbox]')].filter(isSafe) : [e];
          if (siblings.length > 1) {
            siblings.forEach(c => seenCheckboxes.add(c));
            const { section, primaryContainer } = getContainerContext(e);
            const qLabel = txt(groupBox.querySelector('legend,.field-label,.label,[role=heading]')) || groupBox.getAttribute('aria-label') || '';
            if (CONSENT_RX.test(qLabel) || SENSITIVE_RX.test(qLabel)) continue;
            records.push({
              kind: 'checkbox-group',
              el: siblings[0],
              els: siblings,
              container: primaryContainer,
              meta: {
                i: records.length,
                label: qLabel,
                name: e.name,
                id: groupBox.id || e.id,
                placeholder: '',
                type: 'checkbox',
                autocomplete: '',
                section,
                filled: siblings.some(c => c.checked),
                options: siblings.map(c => optionLabelForControl(c))
              }
            });
          } else {
            seenCheckboxes.add(e);
            const lbl = optionLabelForControl(e) || label(e);
            if (CONSENT_RX.test(lbl) || SENSITIVE_RX.test(lbl)) continue;
            const { section, primaryContainer } = getContainerContext(e);
            records.push({
              kind: 'checkbox',
              el: e,
              els: [e],
              container: primaryContainer,
              meta: {
                i: records.length,
                label: lbl,
                name: e.name,
                id: e.id,
                placeholder: '',
                type: 'checkbox',
                autocomplete: '',
                section,
                filled: !!e.checked
              }
            });
          }
          continue;
        }

        if (e.matches('[role=combobox],[aria-haspopup=listbox]') && !e.matches('input,select,textarea') && isVisible(e)) {
          const lbl = label(e);
          if (!lbl || SENSITIVE_RX.test(lbl)) continue;
          const { section, primaryContainer } = getContainerContext(e);
          const currentTxt = txt(e);
          records.push({
            kind: 'custom-select',
            el: e,
            els: [e],
            container: primaryContainer,
            meta: {
              i: records.length,
              label: lbl,
              name: '',
              id: e.id,
              placeholder: '',
              type: 'select-one',
              autocomplete: '',
              section,
              filled: !!(currentTxt && !/^(choose|select|--)/i.test(currentTxt))
            }
          });
          continue;
        }

        if (e.matches('input,textarea,select') && !e.matches('input[type=radio],input[type=checkbox]') && isSafe(e)) {
          const { section, primaryContainer } = getContainerContext(e);
          const lbl = label(e);
          const filled = e.tagName === 'SELECT'
            ? !!(e.value && !/^(select|choose|--|please)/i.test(e.options[e.selectedIndex]?.text.trim() || ''))
            : !!e.value;
          records.push({
            kind: e.tagName === 'SELECT' ? 'select' : 'input',
            el: e,
            els: [e],
            container: primaryContainer,
            meta: {
              i: records.length,
              label: lbl,
              name: e.name,
              id: e.id,
              placeholder: e.placeholder || '',
              type: e.type,
              autocomplete: e.autocomplete || '',
              section,
              filled
            }
          });
        }
      }

      assignSectionIndices(records);
      for (const r of records) {
        if (typeof r.sectionIndex === 'number') r.meta.sectionIndex = r.sectionIndex;
      }
      return records.map(r => r.meta);
    },

    async fill(items, overwrite) {
      done = [];
      const out = [];
      for (const { i, value } of items) {
        const rec = records[i];
        let status = 'Unsupported';
        try {
          if (!rec || !rec.el?.isConnected) {
            status = 'Unsupported: rescan';
            out.push({ i, status });
            continue;
          }

          if (rec.kind === 'input' || rec.kind === 'select') {
            const e = rec.el;
            if (!isSafe(e)) {
              status = 'Unsupported: rescan';
            } else if (e.tagName === 'SELECT') {
              const opts = [...e.options].map((o, idx) => ({
                value: o.value,
                text: o.text,
                disabled: o.disabled,
                isPlaceholder: idx === 0 && (!o.value || /^(select|choose|--)/i.test(o.text.trim()))
              }));
              const hit = findBestOption(opts, value);
              if (!hit) {
                status = 'Needs review: no matching option';
              } else if (e.value === hit.value && rec.meta.filled) {
                status = 'Already filled';
              } else if (rec.meta.filled && !overwrite) {
                status = 'Skipped: has a value';
              } else {
                const old = e.value;
                setNativeValue(e, hit.value);
                pulseHighlight(e);
                await new Promise(r => setTimeout(r, 80));
                if (e.value !== old) done.push({ kind: 'value', e, old, now: e.value });
                status = e.value === hit.value ? 'Filled' : 'Validation failed';
              }
            } else {
              let v = String(value ?? '');
              if (e.type === 'date' || e.type === 'month') {
                const formatted = formatDateValue(v, e.type);
                if (!formatted) {
                  out.push({ i, status: 'Skipped: non-date value' });
                  continue;
                }
                v = formatted;
              }
              if (e.value === v) status = 'Already filled';
              else if (e.value && !overwrite) status = 'Skipped: has a value';
              else {
                const old = e.value;
                setNativeValue(e, v);
                pulseHighlight(e);
                await new Promise(r => setTimeout(r, 80));
                if (e.value !== old) done.push({ kind: 'value', e, old, now: e.value });
                status = e.value === v && e.checkValidity() ? 'Filled' : 'Validation failed';
              }
            }
          } else if (rec.kind === 'radio-group') {
            const checked = rec.els.find(r => r.checked);
            if (checked && !overwrite) {
              status = 'Skipped: has a value';
            } else {
              const opts = rec.els.map(r => ({ el: r, text: optionLabelForControl(r), value: r.value, disabled: r.disabled }));
              const hit = findBestOption(opts, value);
              if (!hit) status = 'Needs review: no matching option';
              else if (hit.el.checked) status = 'Already filled';
              else {
                const prev = checked || null;
                hit.el.click();
                if (!hit.el.checked) {
                  hit.el.checked = true;
                  hit.el.dispatchEvent(new Event('change', { bubbles: true }));
                }
                pulseHighlight(hit.el.closest('label') || hit.el);
                done.push({ kind: 'radio', prev, now: hit.el });
                status = hit.el.checked ? 'Filled' : 'Validation failed';
              }
            }
          } else if (rec.kind === 'aria-radiogroup') {
            const checked = rec.els.find(r => r.getAttribute('aria-checked') === 'true');
            if (checked && !overwrite) {
              status = 'Skipped: has a value';
            } else {
              const opts = rec.els.map(r => ({ el: r, text: r.getAttribute('aria-label') || txt(r), value: '', disabled: false }));
              const hit = findBestOption(opts, value);
              if (!hit) status = 'Needs review: no matching option';
              else if (hit.el === checked) status = 'Already filled';
              else {
                hit.el.click();
                pulseHighlight(hit.el);
                done.push({ kind: 'aria-radio', prev: checked || null, now: hit.el });
                status = 'Filled';
              }
            }
          } else if (rec.kind === 'checkbox') {
            const e = rec.el;
            const want = /^(yes|true|1|present|remote|willing)$/i.test(String(value).trim()) ||
              cleanNorm(String(value)).includes(cleanNorm(rec.meta.label));
            if (!want) status = 'Skipped: condition not met';
            else if (e.checked) status = 'Already filled';
            else {
              e.click();
              if (!e.checked) {
                e.checked = true;
                e.dispatchEvent(new Event('change', { bubbles: true }));
              }
              pulseHighlight(e.closest('label') || e);
              done.push({ kind: 'checkbox', e, old: false });
              status = e.checked ? 'Filled' : 'Validation failed';
            }
          } else if (rec.kind === 'checkbox-group') {
            const already = rec.els.some(c => c.checked);
            if (already && !overwrite) {
              status = 'Skipped: has a value';
            } else {
              const tokens = String(value || '').split(/[,;|/\n]+/).map(s => cleanNorm(s)).filter(Boolean);
              const changed = [];
              for (const c of rec.els) {
                const lbl = cleanNorm(optionLabelForControl(c));
                const should = tokens.some(t => t === lbl || sameAlias(t, lbl) || (lbl.length >= 3 && t.includes(lbl)));
                if (should !== c.checked) {
                  const prev = c.checked;
                  c.click();
                  if (c.checked !== should) {
                    c.checked = should;
                    c.dispatchEvent(new Event('change', { bubbles: true }));
                  }
                  changed.push({ e: c, old: prev });
                  pulseHighlight(c.closest('label') || c);
                }
              }
              if (changed.length) {
                changed.forEach(x => done.push({ kind: 'checkbox', e: x.e, old: x.old }));
                status = 'Filled';
              } else {
                status = already ? 'Already filled' : 'Needs review: no matching option';
              }
            }
          } else if (rec.kind === 'custom-select') {
            const trigger = rec.el;
            if (rec.meta.filled && !overwrite) {
              status = 'Skipped: has a value';
            } else {
              trigger.click();
              await new Promise(r => setTimeout(r, 120));
              const opts = [...document.querySelectorAll('[role=option]')].filter(isVisible).map(o => ({
                el: o,
                text: txt(o),
                value: o.getAttribute('data-value') || txt(o),
                disabled: o.getAttribute('aria-disabled') === 'true'
              }));
              const hit = findBestOption(opts, value);
              if (hit) {
                hit.el.click();
                pulseHighlight(trigger);
                status = 'Filled';
              } else {
                trigger.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
                status = 'Needs review: no matching option';
              }
            }
          }
        } catch {
          status = 'Unsupported';
        }
        out.push({ i, status });
      }
      return out;
    },

    undo() {
      let n = 0;
      for (const item of done) {
        if (item.kind === 'value' && item.e.isConnected && item.e.value === item.now) {
          setNativeValue(item.e, item.old);
          n++;
        } else if (item.kind === 'checkbox' && item.e.isConnected) {
          if (item.e.checked !== item.old) {
            item.e.checked = item.old;
            item.e.dispatchEvent(new Event('change', { bubbles: true }));
            n++;
          }
        } else if (item.kind === 'radio' && item.now.isConnected) {
          if (item.prev && item.prev.isConnected) {
            item.prev.checked = true;
            item.prev.dispatchEvent(new Event('change', { bubbles: true }));
          } else {
            item.now.checked = false;
            item.now.dispatchEvent(new Event('change', { bubbles: true }));
          }
          n++;
        } else if (item.kind === 'aria-radio' && item.prev?.isConnected) {
          item.prev.click();
          n++;
        }
      }
      done = [];
      return n;
    }
  };
})();
