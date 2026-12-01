import { UpdateProductionPoResponsePo, UpdateProductionPoResponsePoFromJSON, UpdateProductionPoResponsePoToJSON } from './UpdateProductionPoResponsePo.ts';
export interface UpdateProductionPoResponse {
	po: UpdateProductionPoResponsePo;
}
export function UpdateProductionPoResponseFromJSON(json: any): UpdateProductionPoResponse {
	return UpdateProductionPoResponseFromJSONTyped(json, false);
}
export function UpdateProductionPoResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateProductionPoResponse {
	if (json == null) return json;
	return {
		'po': UpdateProductionPoResponsePoFromJSON(json['po']),
	};
}
export function UpdateProductionPoResponseToJSON(value?: UpdateProductionPoResponse | null): any {
	if (value == null) return value;
	return {
		'po': UpdateProductionPoResponsePoToJSON(value.po),
	};
}
