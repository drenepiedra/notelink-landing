// Exposes the app's own line engine (lib/core) to the landing page.
import 'dart:convert';
import 'dart:js_interop';

import 'core/calc_settings.dart';
import 'core/evaluator.dart';
import 'core/categories.dart';
import 'core/currency.dart';
import 'core/goals.dart';
import 'core/models.dart';
import 'core/note_calc.dart';

@JS('notelinkCompute')
external set _compute(JSFunction f);

String compute(String linesJson, String lang) {
  final es = lang == 'es';
  CalcSettings.language = lang;
  CalcSettings.decimalComma = es;
  CalcSettings.defaultCurrency = 'USD';
  final texts = (jsonDecode(linesJson) as List).cast<String>();
  final note = Note(id: 'n', name: 'n', createdAt: 0, lines: [
    for (var i = 0; i < texts.length; i++) NoteLine(id: '$i', kind: LineKind.text, text: texts[i]),
  ]);
  final calc = computeNote(note, {});
  final progress = SavingsProgress.of([note]);
  String? money(double? v) => v == null ? null : formatCurrency(v, calc.currency, true);
  return jsonEncode({
    'lines': [
      for (var i = 0; i < texts.length; i++)
        {
          'value': lineDisplay(calc, i, true).value,
          'income': calc.isIncome[i],
          'total': calc.isTotal[i],
          'goal': _goal(calc.goals[i], progress),
          'category': categorize(texts[i], income: calc.isIncome[i]).id,
        },
    ],
    'spent': money(calc.spent),
    'income': money(calc.income),
    'balance': money(calc.balance),
  });
}

Map<String, Object>? _goal(SavingsGoal? goal, SavingsProgress progress) {
  if (goal == null) return null;
  final saved = progress.savedFor(goal);
  return {
    'saved': formatCurrency(saved, goal.currency, true),
    'target': formatCurrency(goal.target, goal.currency, true),
    'ratio': (saved / goal.target).clamp(0, 1),
  };
}

void main() {
  _compute = ((JSString lines, JSString lang) => compute(lines.toDart, lang.toDart).toJS).toJS;
}
