import { CreateRestockOrderReceiveRequestLines, CreateRestockOrderReceiveRequestLinesFromJSON, CreateRestockOrderReceiveRequestLinesToJSON } from './CreateRestockOrderReceiveRequestLines.ts';
export interface CreateRestockOrderReceiveRequest {
	lines: Array<CreateRestockOrderReceiveRequestLines>;
	note?: string | null;
	/** Push the new quantities to the marketplaces. Default true. */
	syncMarketplaces?: boolean;
}
export function CreateRestockOrderReceiveRequestFromJSON(json: any): CreateRestockOrderReceiveRequest {
	return CreateRestockOrderReceiveRequestFromJSONTyped(json, false);
}
export function CreateRestockOrderReceiveRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateRestockOrderReceiveRequest {
	if (json == null) return json;
	return {
		'lines': ((json['lines'] as Array<any>).map(CreateRestockOrderReceiveRequestLinesFromJSON)),
		'note': json['note'] ?? undefined,
		'syncMarketplaces': json['syncMarketplaces'] ?? undefined,
	};
}
export function CreateRestockOrderReceiveRequestToJSON(value?: CreateRestockOrderReceiveRequest | null): any {
	if (value == null) return value;
	return {
		'lines': ((value.lines as Array<any>).map(CreateRestockOrderReceiveRequestLinesToJSON)),
		'note': value.note,
		'syncMarketplaces': value.syncMarketplaces,
	};
}
