const React=require('react'),{renderToStaticMarkup:rs}=require('react-dom/server'),L=require('react-icons/lu'),fs=require('fs');
const names=process.argv.slice(2);const out={};
for(const n of names){const I=L['Lu'+n];if(!I)throw Error('missing '+n);out[n]=rs(React.createElement(I,{size:'1em',strokeWidth:1.75})).replace(/ style="[^"]*"/,'').replace(/ height="1em" width="1em"/,'')}
fs.writeFileSync(__dirname+'/src/icons.js','const ICONS='+JSON.stringify(out)+';\n');console.log(Object.keys(out).length);
