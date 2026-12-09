import { VisualDiagramType } from '../types/excel';

interface VisualDiagramProps {
  type: VisualDiagramType;
}

export function VisualDiagram({ type }: VisualDiagramProps) {
  return (
    <div className="border border-slate-200 rounded-md bg-slate-50 p-3">
      <div className="text-[11px] font-semibold text-slate-600 mb-2">
        رسم توضيحي للفكرة
      </div>

      <div dir="ltr">
      {type === 'cell-address' && (
        <svg viewBox="0 0 280 96" className="w-full h-24" aria-hidden="true">
          <rect x="10" y="8" width="260" height="80" fill="#FFFFFF" stroke="#CBD5E1" rx="4" />
          <rect x="10" y="8" width="40" height="20" fill="#F1F5F9" stroke="#CBD5E1" />
          <rect x="50" y="8" width="70" height="20" fill="#F1F5F9" stroke="#CBD5E1" />
          <rect x="120" y="8" width="75" height="20" fill="#E7F3EC" stroke="#107C41" />
          <rect x="195" y="8" width="75" height="20" fill="#F1F5F9" stroke="#CBD5E1" />
          <text x="85" y="21" textAnchor="middle" fontSize="10" fill="#475569" fontWeight="600">A</text>
          <text x="157" y="21" textAnchor="middle" fontSize="10" fill="#107C41" fontWeight="700">B</text>
          <text x="232" y="21" textAnchor="middle" fontSize="10" fill="#475569" fontWeight="600">C</text>

          <rect x="10" y="28" width="40" height="20" fill="#F8FAFC" stroke="#CBD5E1" />
          <rect x="10" y="48" width="40" height="20" fill="#E7F3EC" stroke="#107C41" />
          <rect x="10" y="68" width="40" height="20" fill="#F8FAFC" stroke="#CBD5E1" />
          <text x="30" y="41" textAnchor="middle" fontSize="10" fill="#475569">1</text>
          <text x="30" y="61" textAnchor="middle" fontSize="10" fill="#107C41" fontWeight="700">2</text>
          <text x="30" y="81" textAnchor="middle" fontSize="10" fill="#475569">3</text>

          <rect x="120" y="48" width="75" height="20" fill="#E7F3EC" stroke="#107C41" strokeWidth="2" />
          <text x="157" y="61" textAnchor="middle" fontSize="10" fill="#14532D" fontWeight="700">
            الخلية B2
          </text>
        </svg>
      )}

      {type === 'formula-anatomy' && (
        <svg viewBox="0 0 280 90" className="w-full h-22" aria-hidden="true">
          <rect x="8" y="10" width="264" height="32" rx="4" fill="#FFFFFF" stroke="#CBD5E1" />
          <text x="24" y="31" fontSize="14" fontFamily="monospace" fontWeight="700" fill="#107C41">=</text>
          <text x="36" y="31" fontSize="13" fontFamily="monospace" fontWeight="600" fill="#0284C7">MOYENNE</text>
          <text x="97" y="31" fontSize="13" fontFamily="monospace" fill="#334155">(</text>
          <text x="106" y="31" fontSize="13" fontFamily="monospace" fontWeight="600" fill="#D97706">B4:D4</text>
          <text x="150" y="31" fontSize="13" fontFamily="monospace" fill="#334155">)</text>

          <line x1="28" y1="44" x2="28" y2="54" stroke="#107C41" strokeWidth="1.5" />
          <line x1="68" y1="44" x2="108" y2="54" stroke="#0284C7" strokeWidth="1.5" />
          <line x1="128" y1="44" x2="205" y2="54" stroke="#D97706" strokeWidth="1.5" />

          <text x="34" y="68" textAnchor="middle" fontSize="9.5" fill="#107C41" fontWeight="600">
            بداية الصيغة
          </text>
          <text x="112" y="68" textAnchor="middle" fontSize="9.5" fill="#0284C7" fontWeight="600">
            اسم الدالة
          </text>
          <text x="208" y="68" textAnchor="middle" fontSize="9.5" fill="#D97706" fontWeight="600">
            نطاق الخلايا (B4:D4)
          </text>
        </svg>
      )}

      {type === 'merge-center' && (
        <svg viewBox="0 0 280 86" className="w-full h-20" aria-hidden="true">
          <rect x="10" y="8" width="80" height="22" fill="#FFFFFF" stroke="#CBD5E1" />
          <rect x="90" y="8" width="80" height="22" fill="#FFFFFF" stroke="#CBD5E1" />
          <rect x="170" y="8" width="80" height="22" fill="#FFFFFF" stroke="#CBD5E1" />
          <text x="50" y="22" textAnchor="middle" fontSize="9.5" fill="#64748B">العنوان</text>

          <text x="130" y="44" textAnchor="middle" fontSize="9.5" fill="#107C41" fontWeight="600">
            ↓ Fusionner et centrer (دمج وتوسيط)
          </text>

          <rect x="10" y="53" width="240" height="24" fill="#E7F3EC" stroke="#107C41" strokeWidth="1.5" />
          <text x="130" y="68" textAnchor="middle" fontSize="10" fill="#14532D" fontWeight="700">
            عنوان الجدول موحّد في الوسط
          </text>
        </svg>
      )}

      {type === 'wrap-text' && (
        <svg viewBox="0 0 280 86" className="w-full h-20" aria-hidden="true">
          <rect x="10" y="14" width="88" height="22" fill="#FFFFFF" stroke="#CBD5E1" />
          <text x="16" y="28" fontSize="9" fill="#94A3B8">Notes d&apos;inf...</text>
          <text x="138" y="24" textAnchor="middle" fontSize="9" fill="#107C41" fontWeight="600">
            التفاف النص
          </text>
          <text x="138" y="36" textAnchor="middle" fontSize="11" fill="#107C41" fontWeight="700">
            →
          </text>
          <rect x="184" y="10" width="84" height="58" fill="#E7F3EC" stroke="#107C41" strokeWidth="1.5" />
          <text x="192" y="26" fontSize="9.5" fill="#14532D" fontWeight="600">Notes</text>
          <text x="192" y="39" fontSize="9.5" fill="#14532D" fontWeight="600">d&apos;info</text>
          <text x="192" y="52" fontSize="9.5" fill="#14532D" fontWeight="600">Semestre 1</text>
        </svg>
      )}

      {type === 'freeze-panes' && (
        <svg viewBox="0 0 280 90" className="w-full h-22" aria-hidden="true">
          <rect x="14" y="10" width="252" height="70" fill="#FFFFFF" stroke="#CBD5E1" rx="3" />
          <rect x="14" y="10" width="252" height="20" fill="#E7F3EC" />
          <rect x="14" y="10" width="66" height="70" fill="#E7F3EC" fillOpacity="0.65" />
          <line x1="14" y1="30" x2="266" y2="30" stroke="#107C41" strokeWidth="2" />
          <line x1="80" y1="10" x2="80" y2="80" stroke="#107C41" strokeWidth="2" />
          <text x="47" y="23" textAnchor="middle" fontSize="9" fill="#14532D" fontWeight="700">
            مجمّد
          </text>
          <text x="172" y="23" textAnchor="middle" fontSize="9.5" fill="#14532D" fontWeight="600">
            صف العناوين يبقى ثابتاً
          </text>
          <text x="172" y="58" textAnchor="middle" fontSize="9.5" fill="#64748B">
            باقي الصفوف والأعمدة تتحرك بحرية
          </text>
        </svg>
      )}

      {type === 'conditional-bars' && (
        <svg viewBox="0 0 280 86" className="w-full h-20" aria-hidden="true">
          <rect x="14" y="8" width="252" height="22" fill="#FFFFFF" stroke="#CBD5E1" />
          <rect x="16" y="10" width="210" height="18" fill="#BBF7D0" />
          <text x="256" y="22" textAnchor="end" fontSize="10" fontFamily="monospace" fill="#0F172A">95</text>

          <rect x="14" y="32" width="252" height="22" fill="#FFFFFF" stroke="#CBD5E1" />
          <rect x="16" y="34" width="150" height="18" fill="#BBF7D0" />
          <text x="256" y="46" textAnchor="end" fontSize="10" fontFamily="monospace" fill="#0F172A">72</text>

          <rect x="14" y="56" width="252" height="22" fill="#FEE2E2" stroke="#FCA5A5" />
          <text x="24" y="70" fontSize="9.5" fill="#B91C1C" fontWeight="600">
            الشرط: &lt; 60
          </text>
          <text x="256" y="70" textAnchor="end" fontSize="10" fontFamily="monospace" fill="#B91C1C" fontWeight="700">54</text>
        </svg>
      )}

      {type === 'sort-filter' && (
        <svg viewBox="0 0 280 86" className="w-full h-20" aria-hidden="true">
          <rect x="14" y="10" width="108" height="64" fill="#FFFFFF" stroke="#CBD5E1" rx="3" />
          <rect x="14" y="10" width="108" height="18" fill="#F1F5F9" />
          <text x="68" y="22" textAnchor="middle" fontSize="9" fill="#334155" fontWeight="700">
            النقطة ▼
          </text>
          <text x="68" y="42" textAnchor="middle" fontSize="9.5" fill="#64748B">54 · 95 · 80</text>
          <text x="68" y="58" textAnchor="middle" fontSize="9" fill="#64748B">غير مرتب</text>

          <text x="142" y="44" textAnchor="middle" fontSize="11" fill="#107C41" fontWeight="700">→</text>

          <rect x="162" y="10" width="104" height="64" fill="#FFFFFF" stroke="#107C41" rx="3" />
          <rect x="162" y="10" width="104" height="18" fill="#E7F3EC" />
          <text x="214" y="22" textAnchor="middle" fontSize="9" fill="#14532D" fontWeight="700">
            فرز تنازلي (Z→A)
          </text>
          <text x="214" y="42" textAnchor="middle" fontSize="9.5" fill="#0F172A">95 · 80 · 54</text>
          <text x="214" y="58" textAnchor="middle" fontSize="9" fill="#107C41">من الأعلى للأقل</text>
        </svg>
      )}

      {type === 'chart-preview' && (
        <svg viewBox="0 0 280 88" className="w-full h-22" aria-hidden="true">
          <rect x="14" y="8" width="252" height="72" fill="#FFFFFF" stroke="#CBD5E1" rx="3" />
          <line x1="36" y1="66" x2="246" y2="66" stroke="#94A3B8" strokeWidth="1.2" />
          <rect x="52" y="34" width="24" height="32" fill="#107C41" rx="2" />
          <rect x="102" y="22" width="24" height="44" fill="#0284C7" rx="2" />
          <rect x="152" y="42" width="24" height="24" fill="#107C41" rx="2" />
          <rect x="202" y="18" width="24" height="48" fill="#0284C7" rx="2" />
          <text x="64" y="75" textAnchor="middle" fontSize="8" fill="#64748B">C1</text>
          <text x="114" y="75" textAnchor="middle" fontSize="8" fill="#64748B">Exam</text>
          <text x="164" y="75" textAnchor="middle" fontSize="8" fill="#64748B">Proj</text>
          <text x="214" y="75" textAnchor="middle" fontSize="8" fill="#64748B">Moy</text>
        </svg>
      )}

      {type === 'pivot-summary' && (
        <svg viewBox="0 0 280 86" className="w-full h-20" aria-hidden="true">
          <rect x="10" y="12" width="96" height="62" fill="#FFFFFF" stroke="#CBD5E1" rx="3" />
          <text x="58" y="26" textAnchor="middle" fontSize="9" fill="#475569" fontWeight="600">
            500 صف خام
          </text>
          <line x1="22" y1="36" x2="94" y2="36" stroke="#CBD5E1" strokeWidth="2" />
          <line x1="22" y1="48" x2="94" y2="48" stroke="#CBD5E1" strokeWidth="2" />
          <line x1="22" y1="60" x2="94" y2="60" stroke="#CBD5E1" strokeWidth="2" />

          <text x="132" y="46" textAnchor="middle" fontSize="11" fill="#107C41" fontWeight="700">→</text>

          <rect x="156" y="12" width="112" height="62" fill="#E7F3EC" stroke="#107C41" rx="3" />
          <text x="212" y="27" textAnchor="middle" fontSize="9.5" fill="#14532D" fontWeight="700">
            جدول محوري ملخص
          </text>
          <text x="212" y="45" textAnchor="middle" fontSize="9" fill="#0F172A">
            ناجح (Admis): 4
          </text>
          <text x="212" y="60" textAnchor="middle" fontSize="9" fill="#0F172A">
            مراجعة (À revoir): 1
          </text>
        </svg>
      )}

      {type === 'borders-grid' && (
        <svg viewBox="0 0 280 84" className="w-full h-20" aria-hidden="true">
          <rect x="18" y="14" width="96" height="54" fill="#FFFFFF" stroke="#E2E8F0" strokeDasharray="3 2" />
          <text x="66" y="45" textAnchor="middle" fontSize="9" fill="#94A3B8">
            خطوط الشاشة
          </text>
          <text x="140" y="44" textAnchor="middle" fontSize="11" fill="#107C41" fontWeight="700">→</text>
          <rect x="166" y="14" width="96" height="54" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.5" />
          <line x1="166" y1="32" x2="262" y2="32" stroke="#0F172A" strokeWidth="1.2" />
          <line x1="214" y1="14" x2="214" y2="68" stroke="#0F172A" strokeWidth="1.2" />
          <text x="214" y="79" textAnchor="middle" fontSize="8.5" fill="#107C41" fontWeight="600">
            تظهر بوضوح على الورق
          </text>
        </svg>
      )}

      {type === 'fill-handle' && (
        <svg viewBox="0 0 280 86" className="w-full h-20" aria-hidden="true">
          <rect x="44" y="10" width="192" height="22" fill="#E7F3EC" stroke="#107C41" strokeWidth="2" />
          <text x="140" y="24" textAnchor="middle" fontSize="9.5" fontFamily="monospace" fill="#14532D" fontWeight="600">=MOYENNE(B4:D4)</text>
          <rect x="232" y="28" width="7" height="7" fill="#107C41" stroke="#FFFFFF" />

          <rect x="44" y="34" width="192" height="20" fill="#FFFFFF" stroke="#94A3B8" strokeDasharray="3 2" />
          <text x="140" y="47" textAnchor="middle" fontSize="9.5" fontFamily="monospace" fill="#475569">=MOYENNE(B5:D5)</text>

          <rect x="44" y="54" width="192" height="20" fill="#FFFFFF" stroke="#94A3B8" strokeDasharray="3 2" />
          <text x="140" y="67" textAnchor="middle" fontSize="9.5" fontFamily="monospace" fill="#475569">=MOYENNE(B6:D6)</text>
        </svg>
      )}

      {type === 'number-format' && (
        <svg viewBox="0 0 280 84" className="w-full h-20" aria-hidden="true">
          <rect x="14" y="20" width="66" height="36" fill="#FFFFFF" stroke="#CBD5E1" rx="3" />
          <text x="47" y="42" textAnchor="middle" fontSize="11" fontFamily="monospace" fill="#334155">0,25</text>

          <text x="96" y="42" textAnchor="middle" fontSize="11" fill="#107C41" fontWeight="700">→</text>

          <rect x="112" y="12" width="72" height="24" fill="#E7F3EC" stroke="#107C41" rx="3" />
          <text x="148" y="28" textAnchor="middle" fontSize="10.5" fontFamily="monospace" fill="#14532D" fontWeight="600">25,0 %</text>

          <rect x="194" y="12" width="72" height="24" fill="#F8FAFC" stroke="#CBD5E1" rx="3" />
          <text x="230" y="28" textAnchor="middle" fontSize="10.5" fontFamily="monospace" fill="#0F172A">0,25 €</text>

          <text x="189" y="62" textAnchor="middle" fontSize="9" fill="#64748B">
            نفس القيمة الحقيقية، بشكل عرض مختلف
          </text>
        </svg>
      )}
      </div>
    </div>
  );
}
