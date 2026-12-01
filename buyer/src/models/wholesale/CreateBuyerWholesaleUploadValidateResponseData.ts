import { CreateBuyerWholesaleUploadValidateResponseDataLines, CreateBuyerWholesaleUploadValidateResponseDataLinesFromJSON, CreateBuyerWholesaleUploadValidateResponseDataLinesToJSON } from './CreateBuyerWholesaleUploadValidateResponseDataLines.ts';
import { CreateBuyerWholesaleUploadValidateResponseDataUnmatched, CreateBuyerWholesaleUploadValidateResponseDataUnmatchedFromJSON, CreateBuyerWholesaleUploadValidateResponseDataUnmatchedToJSON } from './CreateBuyerWholesaleUploadValidateResponseDataUnmatched.ts';
export interface CreateBuyerWholesaleUploadValidateResponseData {
	catalogId: string;
	lines: Array<CreateBuyerWholesaleUploadValidateResponseDataLines>;
	unmatched: Array<CreateBuyerWholesaleUploadValidateResponseDataUnmatched>;
}
export function CreateBuyerWholesaleUploadValidateResponseDataFromJSON(json: any): CreateBuyerWholesaleUploadValidateResponseData {
	return CreateBuyerWholesaleUploadValidateResponseDataFromJSONTyped(json, false);
}
export function CreateBuyerWholesaleUploadValidateResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerWholesaleUploadValidateResponseData {
	if (json == null) return json;
	return {
		'catalogId': json['catalogId'],
		'lines': ((json['lines'] as Array<any>).map(CreateBuyerWholesaleUploadValidateResponseDataLinesFromJSON)),
		'unmatched': ((json['unmatched'] as Array<any>).map(CreateBuyerWholesaleUploadValidateResponseDataUnmatchedFromJSON)),
	};
}
export function CreateBuyerWholesaleUploadValidateResponseDataToJSON(value?: CreateBuyerWholesaleUploadValidateResponseData | null): any {
	if (value == null) return value;
	return {
		'catalogId': value.catalogId,
		'lines': ((value.lines as Array<any>).map(CreateBuyerWholesaleUploadValidateResponseDataLinesToJSON)),
		'unmatched': ((value.unmatched as Array<any>).map(CreateBuyerWholesaleUploadValidateResponseDataUnmatchedToJSON)),
	};
}
