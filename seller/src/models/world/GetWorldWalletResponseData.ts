import { GetWorldWalletResponseDataCbx, GetWorldWalletResponseDataCbxFromJSON, GetWorldWalletResponseDataCbxToJSON } from './GetWorldWalletResponseDataCbx.ts';
import { GetWorldWalletResponseDataCosm, GetWorldWalletResponseDataCosmFromJSON, GetWorldWalletResponseDataCosmToJSON } from './GetWorldWalletResponseDataCosm.ts';
export interface GetWorldWalletResponseData {
	bucksCents: number;
	cbx: GetWorldWalletResponseDataCbx;
	cosm: GetWorldWalletResponseDataCosm;
}
export function GetWorldWalletResponseDataFromJSON(json: any): GetWorldWalletResponseData {
	return GetWorldWalletResponseDataFromJSONTyped(json, false);
}
export function GetWorldWalletResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldWalletResponseData {
	if (json == null) return json;
	return {
		'bucksCents': json['bucksCents'],
		'cbx': GetWorldWalletResponseDataCbxFromJSON(json['cbx']),
		'cosm': GetWorldWalletResponseDataCosmFromJSON(json['cosm']),
	};
}
export function GetWorldWalletResponseDataToJSON(value?: GetWorldWalletResponseData | null): any {
	if (value == null) return value;
	return {
		'bucksCents': value.bucksCents,
		'cbx': GetWorldWalletResponseDataCbxToJSON(value.cbx),
		'cosm': GetWorldWalletResponseDataCosmToJSON(value.cosm),
	};
}
