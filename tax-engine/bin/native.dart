import 'dart:convert';
import 'dart:io';

import '../lib/gmsi.dart';

Future<void> main() async {
  await for (final line
      in stdin.transform(utf8.decoder).transform(const LineSplitter())) {
    stdout.writeln(handleRequest(line));
  }
}
