//. app.js
var express = require( 'express' ),
    app = express();

var hellos = {
  "en": "Hello",
  "ja": "こんにちは",
  "zh": "你好",
  "ko": "안녕하세요",
  "fr": "Bonjour",
  "de": "Hallo",
  "es": "Hola",
  "it": "Ciao",
  "pt": "Olá",
  "nl": "Hallo",
  "ru": "Привет",
  "uk": "Привіт",
  "pl": "Cześć",
  "cs": "Ahoj",
  "sk": "Ahoj",
  "hu": "Szia",
  "ro": "Salut",
  "bg": "Здравей",
  "sr": "Здраво",
  "hr": "Bok",
  "sl": "Živjo",
  "el": "Γεια σου",
  "tr": "Merhaba",
  "ar": "مرحبا",
  "he": "שלום",
  "fa": "سلام",
  "hi": "नमस्ते",
  "bn": "হ্যালো",
  "pa": "ਸਤ ਸ੍ਰੀ ਅਕਾਲ",
  "gu": "નમસ્તે",
  "mr": "नमस्कार",
  "ta": "வணக்கம்",
  "te": "నమస్తే",
  "kn": "ನಮಸ್ಕಾರ",
  "ml": "നമസ്കാരം",
  "si": "ආයුබෝවන්",
  "th": "สวัสดี",
  "vi": "Xin chào",
  "id": "Halo",
  "ms": "Hai",
  "tl": "Kumusta",
  "sw": "Hujambo",
  "af": "Hallo",
  "et": "Tere",
  "fi": "Hei",
  "da": "Hej",
  "sv": "Hej",
  "no": "Hei",
  "is": "Halló",
  "ga": "Dia dhuit",
  "cy": "Helo",
  "lv": "Sveiki",
  "lt": "Labas",
  "ka": "გამარჯობა",
  "hy": "Բարեւ",
  "kk": "Сәлеметсіз бе",
  "ky": "Салам",
  "uz": "Salom",
  "mn": "Сайн уу",
  "ne": "नमस्ते",
  "my": "မင်္ဂလာပါ",
  "km": "សួស្តី",
  "lo": "ສະບາຍດີ"
};

app.use( express.Router() );

app.get( '/', function( req, res ){
  res.contentType( 'application/json; charset=utf-8' );

  var body = { status: true, hello: 'Hello.' };
  var lang = process.env.LANGUAGE ? process.env.LANGUAGE : ''; 
  if( !lang ){
    var langs = req.headers['accept-language'];
    if( langs ){
      langs = langs.split( ',' );
      for( var i = 0; i < langs.length; i ++ ){
        var lang = langs[i].split( ';' )[0];
        if( lang.indexOf( '-' ) > 0 ){
          lang = lang.split( '-' )[0].toLowerCase();
        } 

        lang = lang.toLowerCase();

        if( lang && hellos[lang] ){
          break;
        }
      }
    }
  }

  //console.log( {lang} );

  if( lang && hellos[lang] ){
    body.hello = hellos[lang];
  }

  res.write( JSON.stringify( body, null, 2 ) );
  res.end();
});


var port = process.env.PORT || 8080;
app.listen( port );
console.log( "server starting on " + port + " ..." );
