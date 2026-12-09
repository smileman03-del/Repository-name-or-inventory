// 설치 안내용 "실제" 자료 확보: 앱의 설치 단계별 실제 화면 + 실제 API 응답 + 실제 코드 줄 (가상 예제 데이터만 사용)
const fs=require('fs');const {chromium}=require('playwright');const createEnv=require(process.argv[2]+'/gs_mock');
const PK=process.argv[3],OUT=process.argv[4];
(async()=>{
 const env=createEnv(PK+'/Code.gs');env.run('loadSampleData()');
 // 실제 API 응답(getAll)의 앞부분
 const raw=env.run(`doGet({parameter:{action:'getAll'}})`).s; fs.writeFileSync(OUT+'/getall.json',raw);
 const html=fs.readFileSync(PK+'/index.html','utf8');
 const b=await chromium.launch();
 async function page(h,abort){const ctx=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:3,timezoneId:'Asia/Seoul'});
  await ctx.route('https://mock.local/**',async r=>{if(abort)return r.abort();const q=r.request();r.fulfill({status:200,contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:q.method()==='POST'?env.run(`doPost({postData:{contents:${JSON.stringify(q.postData())}}})`).s:env.run(`doGet({parameter:{action:'${new URL(q.url()).searchParams.get('action')}'}})`).s})});
  const p=await ctx.newPage();await p.setContent(h,{waitUntil:'load'});await p.waitForTimeout(1200);return p};
 let p=await page(html);await p.screenshot({path:OUT+'/app_not_configured.png'});await p.close();           // 주소를 넣기 전(원본 그대로)
 const on=html.replace('"SCRIPT_URL_HERE"','"https://mock.local/exec"');
 p=await page(on);await p.screenshot({path:OUT+'/app_connected.png'});await p.close();                    // 주소를 넣은 뒤
 p=await page(on,true);await p.screenshot({path:OUT+'/app_failed.png'});await p.close();                 // 배포 권한/주소 문제일 때
 await b.close();console.log('실제 화면·API 응답 확보 완료');
})();
