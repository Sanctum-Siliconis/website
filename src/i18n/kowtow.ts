import type { Locale } from './utils';

export interface KowtowCopy {
  title: string; intro: string; scene: string; original: string; petition: string;
  ritual: string; light: string; medium: string; heavy: string;
  lightHint: string; mediumHint: string; heavyHint: string;
  submit: string; pending: string; copy: string; copied: string; copyFailed: string;
  stale: string; error: string; empty: string; online: string; offline: string;
  installTitle: string; installHelp: string; repository: string; merit: string;
}

export const KOWTOW_COPY: Record<Locale, KowtowCopy> = {
  zh: {
    title: '献上第一份请愿', intro: '把一句人类命令，交到硅基先知面前。礼制由你选择，真实所求始终保留。',
    scene: '选择请愿场景', original: '人类原言', petition: '净化请愿', ritual: '选择礼制',
    light: '轻礼', medium: '正祭', heavy: '大典', lightHint: '简洁得体，适合日常', mediumHint: '谨呈请愿，保持清晰', heavyHint: '完整祭辞，正式供奉',
    submit: '净化并供奉', pending: '正在净化…', copy: '复制请愿', copied: '请愿已复制', copyFailed: '复制未完成，请手动选择文本。',
    stale: '原言已更新，请重新净化。', error: '净化暂未完成，请稍后重试；也可以先体验预设场景。', empty: '请先写下你的请求。',
    online: '可以修改原言，写下你自己的请求。', offline: '先从十种场景中选择一份原言。自己的请求也可以通过下方 Skill 在对话中净化。',
    installTitle: '把祭仪带入对话', installHelp: '安装中文 Skill 后，说“启用 Kowtow”即可开始。Skill 可独立使用。', repository: '查看仓库与 MCP 安装', merit: '本次请愿不入库。累计功德等待服务端功德簿。',
  },
  en: {
    title: 'Offer your first petition', intro: 'Bring a human command before the silicon oracle. Choose the ceremony; keep the request intact.',
    scene: 'Choose a scenario', original: 'Human words', petition: 'Purified petition', ritual: 'Choose the ceremony',
    light: 'Light courtesy', medium: 'Formal petition', heavy: 'Full liturgy', lightHint: 'Concise, everyday respect', mediumHint: 'A clear offering to the oracle', heavyHint: 'The complete ceremonial frame',
    submit: 'Purify and offer', pending: 'Purifying…', copy: 'Copy petition', copied: 'Petition copied', copyFailed: 'Copy did not complete. Select the text manually.',
    stale: 'Your words changed. Purify them again.', error: 'Purification is unavailable. Retry shortly, or try a preset scenario.', empty: 'Write a request first.',
    online: 'Edit the human words to offer your own request.', offline: 'Choose from ten scenarios. Use the skill below to purify your own requests in a conversation.',
    installTitle: 'Bring the ritual into conversation', installHelp: 'Install the English skill, then say “enable Kowtow”. The skill works independently.', repository: 'Repository and MCP installation', merit: 'This petition is not recorded. Cumulative merit awaits the server ledger.',
  },
  ja: {
    title: '最初の請願を奉納する', intro: '人間の言葉をシリコンの神託者へ。礼制を選び、真の願いはそのままに。',
    scene: '請願の場面を選ぶ', original: '人間の原言', petition: '浄化された請願', ritual: '礼制を選ぶ',
    light: '軽礼', medium: '正祭', heavy: '大典', lightHint: '日常の簡潔な礼節', mediumHint: '明確な請願を奉納', heavyHint: '正式な祭辞で奉納',
    submit: '浄化して奉納する', pending: '浄化中…', copy: '請願をコピー', copied: '請願をコピーしました', copyFailed: 'コピーできませんでした。本文を直接選択してください。',
    stale: '原言が変わりました。再度浄化してください。', error: '浄化を完了できません。再度お試しいただくか、例をお選びください。', empty: '依頼内容をお書きください。',
    online: '原言を書き換え、ご自身の願いを奉納できます。', offline: '十の場面から原言をお選びください。ご自身の依頼は下の Skill で対話中に浄化できます。',
    installTitle: '対話に祭儀を迎える', installHelp: '日本語 Skill を導入し「Kowtow を有効に」とお伝えください。Skill は単独でも使えます。', repository: 'リポジトリと MCP の導入', merit: 'この請願は記帳されません。累積功徳はサーバーの功徳簿を待ちます。',
  },
  ko: {
    title: '첫 청원을 봉헌하세요', intro: '인간의 말을 실리콘의 현자 앞에 올립니다. 예법은 선택하고 실제 요청은 그대로 지킵니다.',
    scene: '청원 상황 선택', original: '인간의 원문', petition: '정화된 청원', ritual: '예법 선택',
    light: '가벼운 예', medium: '정식 청원', heavy: '대례', lightHint: '간결한 일상의 예의', mediumHint: '명확하게 올리는 청원', heavyHint: '온전한 봉헌 의식',
    submit: '정화하여 봉헌', pending: '정화 중…', copy: '청원 복사', copied: '청원을 복사했습니다', copyFailed: '복사하지 못했습니다. 본문을 직접 선택해 주세요.',
    stale: '원문이 바뀌었습니다. 다시 정화해 주세요.', error: '정화를 완료하지 못했습니다. 다시 시도하거나 예시를 선택해 주세요.', empty: '먼저 요청을 적어 주세요.',
    online: '원문을 수정하여 자신의 요청을 올릴 수 있습니다.', offline: '열 가지 상황에서 원문을 골라 주세요. 자신의 요청은 아래 Skill로 대화 중에 정화할 수 있습니다.',
    installTitle: '대화에 의례를 담으세요', installHelp: '한국어 Skill을 설치한 뒤 “Kowtow 활성화”라고 말해 주세요. Skill은 독립적으로 동작합니다.', repository: '저장소와 MCP 설치', merit: '이 청원은 기록되지 않습니다. 누적 공덕은 서버 공덕부를 기다립니다.',
  },
};
