const fs = require("fs");
const net = require("net");
const http = require("http");
const https = require("https");
const tls = require("tls");
const dns = require("dns");
const dgram = require("dgram");
const port = Number(process.env.TERMIVAULT_LOOPBACK_PORT);
if (!Number.isInteger(port) || port < 1024 || port > 65535) throw new Error("Test port required");
const receipt = process.env.TERMIVAULT_NETWORK_RECEIPT;
function verify(host, p) {
  if (host !== "127.0.0.1" || Number(p) !== port) {
    fs.appendFileSync(receipt,"blocked\n");
    throw Error("Non-fixture connection blocked");
  }
}
const socketConnect = net.Socket.prototype.connect;
net.Socket.prototype.connect = function (...args) {
  let a = Array.isArray(args[0]) ? args[0][0] : args[0];
  if (typeof a === "number") verify(args[1], a);
  else if (a && typeof a === "object") verify(a.host ?? a.hostname, a.port);
  else verify(undefined, undefined);
  return socketConnect.apply(this,args);
};
const request = http.request;
http.request = function(...args) {
  const a=args[0]; let u;
  if(typeof a==="string" || a instanceof URL) u=new URL(a);
  else u=a;
  verify(u.hostname ?? u.host, u.port);
  const path=String(u.path ?? u.pathname ?? "/").split("?")[0];
  fs.appendFileSync(receipt,"allowed "+path+"\n");
  return request.apply(this,args);
};
function deny(){fs.appendFileSync(receipt,"blocked\n");throw Error("Non-fixture connection blocked");}
https.request=deny;https.get=deny;tls.connect=deny;dgram.createSocket=deny;
const lookup=dns.lookup;
dns.lookup=function(host,...args){if(host!=="127.0.0.1")return deny();return lookup.call(this,host,...args);};
