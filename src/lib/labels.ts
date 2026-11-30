/**
 * 這個檔案集中定義網站上會用到的「選項」和它們的中文名稱。
 *
 * 為什麼要集中放在這裡？
 * 後台的下拉選單（collections 裡的 select 欄位）和前台顯示的標籤
 * 都要用同一份清單。放在同一個檔案，改一次兩邊都會跟著變，
 * 不會發生「後台叫『部分正確』、前台卻顯示『半對』」這種不一致。
 */

// ── 查證結果 ─────────────────────────────────────────────
// value 是存在資料庫裡的英文代碼；label 是給人看的中文
export const VERDICTS = [
  {
    value: 'true',
    label: '屬實',
    icon: '✅',
    description: '主要內容有可靠證據支持，沒有重大遺漏。',
  },
  {
    value: 'partly-true',
    label: '部分正確',
    icon: '⚠️',
    description: '有一部分屬實，但缺少重要脈絡、誇大，或混入了不正確的部分。',
  },
  {
    value: 'false',
    label: '錯誤',
    icon: '❌',
    description: '與可靠證據相矛盾。',
  },
  {
    value: 'unproven',
    label: '尚無定論',
    icon: '❓',
    description: '目前公開的證據不足以判斷，或事情還在進行中。',
  },
] as const

export type VerdictValue = (typeof VERDICTS)[number]['value']

// ── 說法的提出者 ─────────────────────────────────────────
// 用來記錄「這個說法通常是誰在講」，讓讀者看出我們有沒有只查某一邊
export const PARTIES = [
  { value: 'kmt', label: '國民黨' },
  { value: 'dpp', label: '民進黨' },
  { value: 'tpp', label: '民眾黨' },
  { value: 'government', label: '政府機關' },
  { value: 'civil', label: '民間團體' },
  { value: 'online', label: '網路流傳' },
  { value: 'other', label: '其他' },
] as const

// ── 證據和說法的關係 ─────────────────────────────────────
export const STANCES = [
  { value: 'supports', label: '支持這個說法' },
  { value: 'refutes', label: '反駁這個說法' },
  { value: 'context', label: '補充脈絡' },
] as const

// ── 來源類型 ─────────────────────────────────────────────
// 排列順序大致是「一手資料」在前、「二手轉述」在後
export const SOURCE_TYPES = [
  { value: 'government', label: '政府資料' },
  { value: 'court', label: '法院判決' },
  { value: 'law', label: '法規條文' },
  { value: 'academic', label: '學術論文' },
  { value: 'financial', label: '財務報告' },
  { value: 'statement', label: '官方聲明' },
  { value: 'news', label: '新聞報導' },
  { value: 'other', label: '其他' },
] as const

// ── 發布狀態 ─────────────────────────────────────────────
export const STATUSES = [
  { value: 'draft', label: '草稿（只有編輯看得到）' },
  { value: 'published', label: '已發布（所有人看得到）' },
] as const

/** 小工具：用代碼查中文名稱，查不到就原樣回傳 */
export function labelOf(
  list: ReadonlyArray<{ value: string; label: string }>,
  value: string | null | undefined,
): string {
  return list.find((item) => item.value === value)?.label ?? value ?? ''
}

/** 把上面的清單轉成 Payload select 欄位需要的格式 */
export function toOptions(list: ReadonlyArray<{ value: string; label: string }>) {
  return list.map(({ value, label }) => ({ value, label }))
}
