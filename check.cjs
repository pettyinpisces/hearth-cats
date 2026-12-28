// Smoke test for the installer. Only the shipped source is run. The supplied cabin is data.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
if(!process.argv[2])throw Error('Give the path to an unmodified Ori-Sim sim/sim.html');
const html=fs.readFileSync(path.join(__dirname,'Hearth-Cats.html'),'utf8');
const source=html.split('<script>')[1].split('const $=id=>')[0];
const page=fs.readFileSync(process.argv[2],'utf8');
const assert=require('node:assert/strict');
const test=`
(async()=>{
 const clean=await inspectPage(page);
 assert.equal(clean.profiles,null);
 const cases=[defaults,[{...defaults[0],name:'Skye',eyes:'lake'}],[{...defaults[1],name:'</script>$&🐾'}]];
 for(const profile of cases){
   const modified=install(clean.original,profile);
   const reloaded=await inspectPage(modified);
   assert.equal(reloaded.original,clean.original);
   assert.equal(JSON.stringify(reloaded.profiles),JSON.stringify(validate(profile)));
   assert.equal(modified.split('</script>').length,clean.original.split('</script>').length);
   assert.equal(install(reloaded.original,defaults),install(clean.original,defaults));
 }
 await assert.rejects(inspectPage(page+'extra'));
 assert.throws(()=>validate([]));
 assert.throws(()=>validate([{...defaults[0],name:' '}]));
 assert.throws(()=>validate([{...defaults[0],pattern:'other'}]));
})()`;
vm.runInNewContext(source+'\n'+test,{page,assert,TextEncoder,crypto:require('node:crypto').webcrypto})
.then(()=>console.log('Passed compatibility, validation, profiles, escaping, reconfiguration and restoration.'))
.catch(e=>{console.error(e);process.exitCode=1});
