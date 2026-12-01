import { exists } from '../../runtime.ts';
import { CreateBuyerCartOptimizerResponseDataLinesLine, CreateBuyerCartOptimizerResponseDataLinesLineFromJSON, CreateBuyerCartOptimizerResponseDataLinesLineToJSON } from './CreateBuyerCartOptimizerResponseDataLinesLine.ts';
import { CreateBuyerCartOptimizerResponseDataLinesPick, CreateBuyerCartOptimizerResponseDataLinesPickFromJSON, CreateBuyerCartOptimizerResponseDataLinesPickToJSON } from './CreateBuyerCartOptimizerResponseDataLinesPick.ts';
export interface CreateBuyerCartOptimizerResponseDataLines {
	line: CreateBuyerCartOptimizerResponseDataLinesLine;
	pick?: CreateBuyerCartOptimizerResponseDataLinesPick | null;
	alternatives: number;
}
export function CreateBuyerCartOptimizerResponseDataLinesFromJSON(json: any): CreateBuyerCartOptimizerResponseDataLines {
	return CreateBuyerCartOptimizerResponseDataLinesFromJSONTyped(json, false);
}
export function CreateBuyerCartOptimizerResponseDataLinesFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerCartOptimizerResponseDataLines {
	if (json == null) return json;
	return {
		'line': CreateBuyerCartOptimizerResponseDataLinesLineFromJSON(json['line']),
		'pick': !exists(json, 'pick') ? undefined : CreateBuyerCartOptimizerResponseDataLinesPickFromJSON(json['pick']),
		'alternatives': json['alternatives'],
	};
}
export function CreateBuyerCartOptimizerResponseDataLinesToJSON(value?: CreateBuyerCartOptimizerResponseDataLines | null): any {
	if (value == null) return value;
	return {
		'line': CreateBuyerCartOptimizerResponseDataLinesLineToJSON(value.line),
		'pick': CreateBuyerCartOptimizerResponseDataLinesPickToJSON(value.pick),
		'alternatives': value.alternatives,
	};
}
