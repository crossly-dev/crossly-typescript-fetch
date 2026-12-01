import { UpdateProductionPoResponsePo, UpdateProductionPoResponsePoFromJSON, UpdateProductionPoResponsePoToJSON } from './UpdateProductionPoResponsePo.ts';
export interface GetProductionPoResponse {
	pos: Array<UpdateProductionPoResponsePo>;
}
export function GetProductionPoResponseFromJSON(json: any): GetProductionPoResponse {
	return GetProductionPoResponseFromJSONTyped(json, false);
}
export function GetProductionPoResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetProductionPoResponse {
	if (json == null) return json;
	return {
		'pos': ((json['pos'] as Array<any>).map(UpdateProductionPoResponsePoFromJSON)),
	};
}
export function GetProductionPoResponseToJSON(value?: GetProductionPoResponse | null): any {
	if (value == null) return value;
	return {
		'pos': ((value.pos as Array<any>).map(UpdateProductionPoResponsePoToJSON)),
	};
}
