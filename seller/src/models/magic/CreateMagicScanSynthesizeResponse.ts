import { CreateMagicScanSynthesizeResponsePayload, CreateMagicScanSynthesizeResponsePayloadFromJSON, CreateMagicScanSynthesizeResponsePayloadToJSON } from './CreateMagicScanSynthesizeResponsePayload.ts';
export interface CreateMagicScanSynthesizeResponse {
	draftId: string;
	payload: CreateMagicScanSynthesizeResponsePayload;
}
export function CreateMagicScanSynthesizeResponseFromJSON(json: any): CreateMagicScanSynthesizeResponse {
	return CreateMagicScanSynthesizeResponseFromJSONTyped(json, false);
}
export function CreateMagicScanSynthesizeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateMagicScanSynthesizeResponse {
	if (json == null) return json;
	return {
		'draftId': json['draftId'],
		'payload': CreateMagicScanSynthesizeResponsePayloadFromJSON(json['payload']),
	};
}
export function CreateMagicScanSynthesizeResponseToJSON(value?: CreateMagicScanSynthesizeResponse | null): any {
	if (value == null) return value;
	return {
		'draftId': value.draftId,
		'payload': CreateMagicScanSynthesizeResponsePayloadToJSON(value.payload),
	};
}
