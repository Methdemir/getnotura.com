import 'dart:js_interop';

import '../lib/gmsi.dart';

@JS('vhTaxRequest')
external set _request(JSFunction callback);

void main() {
  _request = ((JSString request) => handleRequest(request.toDart).toJS).toJS;
}
