const {parentPort,workerData}=require('worker_threads');
let checksum=0;
for(let i=0;i<250000;i++) checksum=(checksum+i)%1000003;
parentPort.postMessage({generado:new Date().toISOString(),total:workerData.length,checksum});
