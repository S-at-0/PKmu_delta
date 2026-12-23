// noinspection EqualityComparisonWithCoercionJS,FallThroughInSwitchStatementJS
{
    const {dataview, quickadd, modalforms} = app.plugins.plugins;
    const noema = {
        dv: dataview.api,
        qa: quickadd.api,
        mf: modalforms.api,
        cm: await self.require.import("@codemirror/view"),
        obsidian: await self.require.import("obsidian"),
    };
    await Promise.resolve(Object.assign(window, noema))
        .then(_ => console.info("Loaded noemata."))
}
try{
/*
振り番を受け取り、インラインのDataviewプロパティからモジュールへ変換を試す。
これ無くして手形は語れない。
 */
    const {transDunamis,arche, Mneme:{hyloTipos, cascade}} = self.require("SrcBarn/DatumOvule.js");
    const skia = new Set();//待ち合わせの影: [待つ方, 待たれる方]
    const eidolon = new Map();//読み込み中の写し: path => Promise
    const isOuroboros = (mu, telos, khora = new Set()) => {
        if(mu === telos) return true;
        if(khora.has(mu)) return false;
        khora.add(mu);
        return [...skia].some(([a,b]) => a === mu && isOuroboros(b,telos,khora));
    };

    const tropos = async dunamis =>{
        const {path} = dunamis;
        if(eidolon.has(path)) return await eidolon.get(path);

        const apply = (fn, thisArg, args) => {
            if (thisArg === globalThis) thisArg = null;
            const kytos = [
                Object.create(Object(thisArg)),
                dunamis
            ]
            return Reflect.apply(fn, Object.assign(...kytos), args)
        };
        const get = (target, prop) => {
            const value = Reflect.get(target, prop);
            return ['function', 'object'].includes(hyloTipos(value))
                ? new Proxy(value, {apply})
                : value;
        };
        const kinesis = async function(){
            const morphe = await self.require
                .import(dunamis.path)
                .catch(e=>{
                    console.error("syzygy: import aborted:", dunamis.path, e);
                    throw e;
                })
                .then(x=>new Proxy(x,{get}))
            const hyle = typeof morphe.default === 'function'
                ? morphe.default
                : _=>morphe.default;
            return Object.assign(hyle,morphe);
        }();
        eidolon.set(path,kinesis);
        try{return await kinesis}
        finally{eidolon.delete(path)}
    }
    const syzygy = async hyle => {
        const isDunamis = typeof hyle !== "string";
        const khora = isDunamis? [hyle]: cascade(hyle,false);
        const ousia = isDunamis? null: transDunamis()(hyle)?.path;
        for (const [mu, kytos] of khora.entries()){
            const dunamis = transDunamis()(kytos);
            if(!dunamis){
                console.warn("syzygy: invalid dunamis", kytos);
                continue;
            }
            const {name,path} = dunamis;
            if(ousia && eidolon.has(path) && isOuroboros(path,ousia)){
                console.warn('DOUBLE ENTER',name, [...eidolon.keys()]);
                continue;
            }
            const morphe = [ousia,path];
            skia.add(morphe);
            try{khora[mu] = await tropos(dunamis)}
            //catch (e){new Notice(e.message);throw new Error(e)}
            finally {skia.delete(morphe)}
        }
        if(!isDunamis)Object.assign(khora, {dunamis: transDunamis()(hyle)});
        return isDunamis? khora.shift():khora;
    }
    Object.assign(syzygy,{eidolon,skia});
    Object.assign(syzygy, {plugin: app.plugins.plugins.modules})
    Object.assign(window,{syzygy});
    console.info("Applied noesis.");
}
catch(e){new Notice(e.message); throw e;}
new Notice("Ballistra Constructed");