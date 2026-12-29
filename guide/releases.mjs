import { readFileSync, appendFileSync } from 'node:fs';
const page = readFileSync(new URL('./README.md', import.meta.url), 'utf8');
const repos = [...new Set([...page.split('## 继续')[0].matchAll(/https:\/\/github\.com\/([\w.-]+\/[\w.-]+)/g)].map(m => m[1]))];
if (!repos.length) throw Error('未找到项目');
const out = ['# AI 工具更新周报', '', '项目 | 最新正式发布 | 日期（UTC）', '--- | --- | ---'];
let failures = 0;
for (const repo of repos) {
  let label = '未找到正式发布', date = '—';
  try {
    const r = await fetch('https://api.github.com/repos/' + repo + '/releases/latest', {signal: AbortSignal.timeout(15000), headers: {'User-Agent':'awesome-release-check'}});
    if (r.ok) {
      const data = await r.json();
      label = '[' + data.tag_name.replace(/[^a-zA-Z0-9.+_-]/g,'_') + '](https://github.com/' + repo + '/releases/latest)';
      date = data.published_at.slice(0,10);
    } else if (r.status !== 404) throw Error();
  } catch { label = '查询失败，请重试'; failures++; }
  out.push('[' + repo + '](https://github.com/' + repo + ') | ' + label + ' | ' + date);
}
const report = out.join('\n') + '\n';
console.log(report);
if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY,report);
if (failures) process.exitCode = 1;
