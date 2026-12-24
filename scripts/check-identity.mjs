import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';

const expected={
  'products/spaces/android/drawable/spaces_launcher_foreground.xml':'362b9c5410102bb0feb9fd62eabf72380720badf',
  'products/spaces/android/drawable/spaces_launcher_monochrome.xml':'62fdb296ffd1fb43b7338a02513ba234975a6fab',
  'products/spaces/android/mipmap-anydpi-v26/ic_launcher.xml':'5ae6c1e4acc904412bdd1c9d600165f861e2d96c',
  'products/spaces/android/values/spaces_launcher_colors.xml':'7168a3fc9cadbb43ae2c89e1981a4c5c42023838',
  'products/spaces/app-icon.svg':'324feac9cb36508fed53189c34600c4fa0c72405',
  'products/spaces/favicon.svg':'324feac9cb36508fed53189c34600c4fa0c72405',
  'products/spaces/monochrome.svg':'21e516f18ce34d2de486265a7c29e9733a21c4f0',
  'products/notify/android/drawable/notify_launcher_foreground.xml':'73eb328f1661e710075d466ee92769ed0e30953c',
  'products/notify/android/drawable/notify_launcher_monochrome.xml':'1e4057cdc28edfc0b12ee7ac4a94554a85692f49',
  'products/notify/android/drawable/notify_status.xml':'7867501be804b2e5b592f505a2978eb5f9a04c0f',
  'products/notify/android/mipmap-anydpi-v26/ic_launcher.xml':'a99f7c9e5a337ab55b8cf059d163f40a3699c665',
  'products/notify/android/values/notify_launcher_colors.xml':'1b92f3ae2b5c84b4cb35f8c394ed2cc3aee91efb',
  'products/notify/app-icon.svg':'3285c44dd8be9d2853711ca5c86464d83d9ec031',
  'products/notify/favicon.svg':'3285c44dd8be9d2853711ca5c86464d83d9ec031',
  'products/notify/monochrome.svg':'31a9b6440f235e1ab1fc5f400d73fe5350cf5030',
  'products/open-sync/app-icon.svg':'2244197f59324061d9f62b3af0069cce0b12f85f',
  'products/open-sync/favicon.svg':'2244197f59324061d9f62b3af0069cce0b12f85f',
  'products/open-sync/monochrome.svg':'96ee1407fe7e27106e71aca581ae67eed356da24',
  'products/interactive-ui/android/drawable/interactive_ui_launcher_foreground.xml':'37ed159a3529e379638211c8e085c853f4ebd6ec',
  'products/interactive-ui/android/drawable/interactive_ui_launcher_monochrome.xml':'22664050eaa5fe3d0b278cc7dfe1748f174381e1',
  'products/interactive-ui/android/mipmap-anydpi-v26/ic_launcher.xml':'e85f30c2a85eb8aee7d6dfc71e2127f9598de43a',
  'products/interactive-ui/android/values/interactive_ui_launcher_colors.xml':'5a124215b2bb8a4657676da4ecd2482d7a102538',
  'products/interactive-ui/app-icon.svg':'9c7c225ebbb4b247faac81cd4f7846e59a14ef44',
  'products/interactive-ui/favicon.svg':'9c7c225ebbb4b247faac81cd4f7846e59a14ef44',
  'products/interactive-ui/monochrome.svg':'23c8c99fe67a1dc604ecaa22ceb933556b7fdb30',
  'products/vault/android/drawable/vault_launcher_foreground.xml':'a157203885560bc0d8cf5b5759e616c02945e216',
  'products/vault/android/drawable/vault_launcher_monochrome.xml':'007eb79b5ffa7bb81e5ebb4e1181d7d74d1efdae',
  'products/vault/android/mipmap-anydpi-v26/ic_launcher.xml':'7e0999d0cb12a4713d497357527348c261597a6d',
  'products/vault/android/values/vault_launcher_colors.xml':'8578cb92f0cfd8cf9bc7467f0a0abba7bfd66c70',
  'products/goreeshield/app-icon.svg':'eb641a600b2a601714863046dda39a25d2a5a601',
  'products/goreeshield/favicon.svg':'eb641a600b2a601714863046dda39a25d2a5a601',
  'products/goreeshield/monochrome.svg':'6f90e179d8ea6dbfd6d673dbffdf161d92bcaaba',
  'products/dav/app-icon.svg':'83b53227dbaf5f5fbe476f98c63d67dd5abe6b36',
  'products/dav/favicon.svg':'83b53227dbaf5f5fbe476f98c63d67dd5abe6b36',
  'products/dav/monochrome.svg':'097ad396aa1463cba5ea72ee53a4a0f07dfd77c7',
  'products/backup/app-icon.svg':'c1dcde39dbf2a80609fd74c339be05fd98724aa9',
  'products/backup/favicon.svg':'c1dcde39dbf2a80609fd74c339be05fd98724aa9',
  'products/backup/monochrome.svg':'d15846914827793329b74c789d0854b226c7fcca',
  'products/vault/app-icon.svg':'18a355ac78709c6d9ea4872a6843aa4592553e9a',
  'products/vault/favicon.svg':'18a355ac78709c6d9ea4872a6843aa4592553e9a',
  'products/vault/monochrome.svg':'3078517738932c11c54e8b089da61295c5f5554c',
  'products/vault-passkey/android/drawable/vault_passkey_launcher_foreground.xml':'6ff2d0e7a41caab7ca616dbf6702f85f2c96860c',
  'products/vault-passkey/android/drawable/vault_passkey_launcher_monochrome.xml':'6e3d40cdca9e314b6cf9b55fcb701a8cd0151c28',
  'products/vault-passkey/android/mipmap-anydpi-v26/ic_launcher.xml':'5d1f377c8a4b1775c15460771f045e8ec8a78b43',
  'products/vault-passkey/android/values/vault_passkey_launcher_colors.xml':'2e00f4426024ca55e57b7be5aa0e22ec6f700348',
  'products/vault-passkey/app-icon-dark.svg':'4c7008317e43fc57cb83910bdbfa6ee78cb93130',
  'products/vault-passkey/app-icon-light.svg':'a052b0465f51fe9967fa885bec54ed69213ee7b1',
  'products/vault-passkey/app-icon.svg':'175a4629bf1cf64152a0d2ee8575f1508c849f18',
  'products/vault-passkey/favicon.svg':'175a4629bf1cf64152a0d2ee8575f1508c849f18',
  'products/vault-passkey/monochrome.svg':'92c759943cfddb2dab0931288ae6cec259a9b369',
  'products/codi/app-icon.svg':'411b6fd85f504286b3bbf3dd1af0cb847a11a9a3',
  'products/codi/favicon.svg':'411b6fd85f504286b3bbf3dd1af0cb847a11a9a3',
  'products/codi/monochrome.svg':'9142b2186e6883736a5e6adc47c08374c2509162',
  'products/commander/app-icon.svg':'e0d29c71a6dec143b12ed05b10b167e966dccf30',
  'products/commander/favicon.svg':'e0d29c71a6dec143b12ed05b10b167e966dccf30',
  'products/commander/monochrome.svg':'3cc3668e53b3f082e2d6769d333a4ce198f847fc',
  'products/identity/app-icon.svg':'ab525ade68a5910f3c76f9dc0c2ec76a73cb289e',
  'products/identity/favicon.svg':'ab525ade68a5910f3c76f9dc0c2ec76a73cb289e',
  'products/identity/monochrome.svg':'c62bc24ef0e614b0fa2ba9e1637b811e7e07fbfd',
  'products/ai/app-icon.svg':'2cb925941cbca0060b8f9ff63fcbb03c27f93194',
  'products/ai/favicon.svg':'2cb925941cbca0060b8f9ff63fcbb03c27f93194',
  'products/ai/monochrome.svg':'ff9eb5c8147116af8ac203469f08bcf71c4a48b6',
  'products/ai/android/drawable/ic_ai_mark.xml':'8c037529ef9c787536f5d13186c4371ba42d0bf2',
  'products/ai/android/drawable/ic_ai.xml':'c0cc0901a99d5f4b735c1ce01172494cecdd20c1',
  'products/ai/android/drawable-v33/ic_ai.xml':'74fe9adbbcb871fd627672222fd490c062b7adf2',
  'products/android-access/app-icon.svg':'b7dcf756071f85e23e3d915273dfa8b93a68f8e0',
  'products/android-access/android/drawable/access_launcher_foreground.xml':'13ddb4abfe98fde09022372fd4f33095e74df71a',
  'products/android-access/android/drawable/access_launcher_monochrome.xml':'2b629f45d4622074873c3bcaa0863a76ce52a0f9',
  'products/android-access/android/mipmap-anydpi-v26/ic_launcher.xml':'1e3a83bf45690d1c847cd31f4cfb8188b36a8487',
  'products/android-access/android/values/access_launcher_colors.xml':'4d3aaa26d05e5c6bd2ca293c91208aa1f531429d',
  'products/context/app-icon-dark.svg':'109f17ce386042e092864c7701b7ffc19ff0c5e9',
  'products/context/app-icon-light.svg':'a5f44d501c4e5e51fdb8dae7691b89d6b41d339c',
  'products/context/app-icon.svg':'ed60c722a1bb232012716c09d64941dd1687dd37',
  'products/context/favicon.svg':'ed60c722a1bb232012716c09d64941dd1687dd37',
  'products/context/monochrome.svg':'412867660c2d2af3b612f38ee7b3018a759e962f',
  'products/drive/app-icon.svg':'7fb35ea8dc1666c8e61ad51a3196097cdcf775ed',
  'products/drive/favicon.svg':'7fb35ea8dc1666c8e61ad51a3196097cdcf775ed',
  'products/drive/monochrome.svg':'72b48ae576a481ee33d0b3aa3336a37552ff2dd7',
  'products/notes/logo.svg':'789c8102f6945fbb066717aa99f8270b6fc3cafa',
  'products/notes/logo-dark.svg':'7278d5648c34f2ff25445a8cbccfbfa0363026e2',
  'products/tv-launcher/logo.svg':'60b51a1bff0005f9544f64b4999010d10e8494df',
  'products/tv-launcher/logo-dark.svg':'cb04252457f836da0b73abb4dca31a05ba63193a',
  'products/tv-launcher/tv-banner.svg':'ab0ed758bb63a965d918169cbe8b1b9797d96cba',
  'products/files/app-icon.svg':'0d25e72358ad7d413258f76094cc56ecd772cdec',
  'products/files/candidates/folio-fold/app-icon.svg':'0d25e72358ad7d413258f76094cc56ecd772cdec',
  'products/keyboard/app-icon.svg':'dea0623051a0f7d53258ec3c152a6a69693b9c60',
  'products/keyboard/android/ic_keyboard.xml':'aa5ff7f9e7e5b232f64983f9717e287eefad0343',
  'products/system-manager/app-icon.svg':'83943d59f2884b2b3e9544bbb55b847ef8b530a2',
  'products/system-manager/candidates/pulse-frame.svg':'83943d59f2884b2b3e9544bbb55b847ef8b530a2',
  'products/gallery/app-icon.svg':'67e993571fffbe0044c3ff1339a5e0c6c1e0afe4',
  'products/gallery/candidates/mosaic-stack.svg':'67e993571fffbe0044c3ff1339a5e0c6c1e0afe4',
  'products/launcher/app-icon.svg':'da4fae2c6ec7a7cf48639cc72c0e763f24160f7f',
  'products/launcher/app-icon-dark.svg':'f8aeeeed6c807874f2f30c14018c3d226047eb39',
  'products/launcher/app-icon-light.svg':'e6bfad2fbb73c52f12b950d975b2a8c1e379d13c',
  'products/launcher/monochrome.svg':'08d9f20e27229c4c3a7bd6a54196470e2a1753e9',
  'products/launcher/android/drawable/launcher_foreground.xml':'280d6c69846be11753e2cd3636dd48e715cb7264',
  'products/launcher/android/drawable/launcher_background.xml':'9b95cace2b18994d468740f78c55373be709bc17',
  'products/launcher/android/drawable/launcher_monochrome.xml':'639d6dfd2a1268a68e8c8251091fb0959651be1e',
  'products/launcher/android/mipmap-anydpi-v26/ic_launcher.xml':'cbaa7d62647dd42b255178b9c4cccc9d42680870',
  'products/mobile-commander/app-icon.svg':'fcdac9c9b9b3fc4642a33034dfd689145fa146cb',
  'products/mobile-commander/android/drawable/commander_launcher_foreground.xml':'02e957d305f8f7eff2b927edfd664e70d63673b4',
  'products/mobile-commander/android/drawable/commander_launcher_monochrome.xml':'bc908ac2ad741c748500fea41465c256becbe540',
  'products/mobile-commander/android/mipmap-anydpi-v26/ic_launcher.xml':'0350d68fedb18c4b4fca76681a68e6fbdba37ad9',
  'products/mobile-commander/android/values/commander_launcher_colors.xml':'3be943023a6e50630904d5e052522f55b121a435',
  'products/goreemark/app-icon.svg':'0f7f2f069f02be8e46d10240710632d4dfdc5068',
  'products/goreemark/monochrome.svg':'2cd7533f9a97ff389ffde201344cf4d928fb88e9',
  'products/viewer/app-icon.svg':'f92bdc2902f47628b3a0e77bbdbe2f35efff0dbe',
  'products/viewer/android/drawable/viewer_launcher_foreground.xml':'926f9ba3d1492afc19fe26a2cce53b22c5656b14',
  'products/viewer/android/drawable/viewer_launcher_monochrome.xml':'fd58d7f34eaea6b34c441fb887b4c6e695ec802e',
  'products/viewer/android/mipmap-anydpi-v26/ic_launcher.xml':'a195d464320d2966ed55f221c202adc22c180453',
  'products/viewer/android/values/viewer_launcher_colors.xml':'ec88aee5c2b78a88879a63f7c046ce7457b842a7',
  'products/dialer/app-icon.svg':'a7569453f2a30cc11fee5eb8f758e95f21ec98ef',
  'products/github-access/app-icon.svg':'20ba89f87a593256be40395f043c5c99f9fe78d3',
  'products/github-access/favicon.svg':'20ba89f87a593256be40395f043c5c99f9fe78d3',
  'products/github-access/monochrome.svg':'3dd62fed917b20979af8039ca80f7f0156af9821',
  'products/mail/app-icon.svg':'6c8bed85e69ea49576261dd253cab750c181366d',
  'products/mail/favicon.svg':'6c8bed85e69ea49576261dd253cab750c181366d',
  'products/mail/monochrome.svg':'417f05cc2ed7c8bfd54ff9dda34a4379854fd0f5',

  'products/contacts/app-icon.svg':'2281264bda184023bb4586bc6ea590a4833aa9b4',
  'products/contacts/favicon.svg':'2281264bda184023bb4586bc6ea590a4833aa9b4',
  'brand/goreecloud/profile-logo-1024.png':'ce1a975bd0500bc7f79386926decb1be3523b992',
  'brand/goreecloud/logo.svg':'c171733ccb86ba5349f27a5d64f5ff8db59a82f4',
  'brand/goreecloud/app-icon.svg':'c171733ccb86ba5349f27a5d64f5ff8db59a82f4',
  'brand/goreecloud/favicon.svg':'c171733ccb86ba5349f27a5d64f5ff8db59a82f4',
  'brand/goreecloud/artwork/connected-world.svg':'1e71e0829a45d218132dad7f33e77d0c27b66f4e',
  'products/gc-ui/app-icon.svg':'f931dada18f8743706981ea6eb1e61f426d96170',
  'products/gc-ui/gc-ui-symbol.svg':'a38257a5242cd9741dfd1c5c87285b56cddeb868',
  'products/gc-ui/gc-ui-logo.svg':'3eff7595a6cfd96ffae2d4497227485696e20e05',
  'products/gc-ui/gc-ui-logo-dark.svg':'f59f6ad3100efb18a8974c8e04e6981437a43c7b',
  'products/gc-ui/artwork/interface-constellation.svg':'7be3cffde81c43aeb037d62f8225f9bd993b0338',
  'products/search/app-icon.svg':'2a0b808f2f9afa28f4f77b5bfd80abd7071d08eb',
  'products/search/logo.svg':'32ce0f0a48777e0a415bd151e78a275a93c02888',
  'products/search/logo-dark.svg':'6471a2ee6c8c3c218ea8d05d24285971c349b26a',
  'products/notify/candidates/linux-app-icon.svg':'cd95f8f3e578b70691e738f63646ff9c06e2d7f3',
  'products/notify/candidates/web-favicon.svg':'296eb78deb3eddff5a45b076c5cbb3b896e7c3ea',
  'products/photos/candidates/linux-app-icon.svg':'0413b92b28ab75255a6dbfbf522ac6aa10f13c19',
  'products/music/app-icon.svg':'95584a3859a6bde32161892eed1302ac544369d7',
  'products/music/logo.svg':'477151a7860d90259e0a6f787a0547250d52bf31',
  'products/music/logo-dark.svg':'2b0f87624bc01a681fc6c61d57cad724a08a9845',
  'products/music/artwork/library-hero.svg':'26e23e471b8ed2acf44389205e620fac02784755',
  'products/photos/app-icon.svg':'3231d720b1ae17a2c49f4d58e98c60acd331118a',
  'products/photos/logo.svg':'194e19d163cfebc8a36de098cdd1aa5aca61de90',
  'products/photos/logo-dark.svg':'44a840214e437d6671eb1c6709bf43b4cc6eebdb',
  'products/messenger/app-icon.svg':'3422fc05429233a22b7f543a69cb9d78c2fd91d4',
  'products/messenger/logo.svg':'c41ee16b8b65010693a7433f53abc9497cdec543',
  'products/messenger/logo-dark.svg':'73644736e8b44892dfe557965a1195b9cbd022fb',
  'products/browser-mobile/app-icon.svg':'c82371aa6fadd45eb26610bf4907e64122d15b12',
  'products/browser-mobile/logo.svg':'b0533693b3204b63d19c942f389b7bc4a286f710',
  'products/browser-mobile/logo-dark.svg':'8fd76d152f0599c3ce2d59c508bb0663251694de',
  'products/browser-mobile/symbol.svg':'d5f96e5dfac25588f4c4a95ac3277adc33d3cafa',
  'products/browser-mobile/monochrome.svg':'56fd59404c83ac8c26416c3a824f8511cf2191d2',
  'products/browser/app-icon.svg':'40de990f52acdfdabb6613ddfaad822c924094a0',
  'products/browser/favicon.svg':'40de990f52acdfdabb6613ddfaad822c924094a0',
  'products/browser/monochrome.svg':'b71e2dc388ee9e94eb2c002d46a3159ac8438861',
  'products/browser/logo.svg':'ab80f9b794834a79cb13430d70f6b23cb1725df7',
  'products/browser/logo-dark.svg':'a021704c2225c962d07968ddc5294e2d9d89b0b0'
};

let failures=0;
for(const [name,sha] of Object.entries(expected)){
  try{
    const data=readFileSync(new URL('../'+name,import.meta.url));
    const actual=createHash('sha1').update('blob '+data.length).update(Buffer.from([0])).update(data).digest('hex');
    if(actual!==sha)throw new Error('source identity mismatch: '+actual);
    console.log('PASS '+name);
  }catch(error){
    console.error('FAIL '+name+': '+error.message);
    failures++;
  }
}
// The founder's permanent GoreeCloud umbrella source must not be modified.
try {
  const png=readFileSync(new URL('../brand/goreecloud/profile-logo-1024.png',import.meta.url));
  if (!png.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10])) ||
      png.readUInt32BE(16)!==1024 || png.readUInt32BE(20)!==1024 ||
      png[24]!==8 || png[25]!==6) {
    throw new Error('expected original 1024x1024 8-bit RGBA PNG');
  }
  const actual=createHash('sha256').update(png).digest('hex');
  if (actual!=='ac5c76fda60abbf5fc65957b18a3b4053dccb4b3cb42687dcd0bb428709c69e8')
    throw new Error('original umbrella PNG SHA-256 mismatch');
  console.log('PASS founder permanent GoreeCloud umbrella logo master');
} catch (e) {
  console.error('FAIL founder permanent GoreeCloud umbrella logo master: '+e.message);
  failures++;
}
if(failures)process.exitCode=1;
console.log('Source identity files checked:',Object.keys(expected).length);
