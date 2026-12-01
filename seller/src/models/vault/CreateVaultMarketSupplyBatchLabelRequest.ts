import { exists } from '../../runtime.ts';
import { CreateVaultMarketSupplyBatchLabelRequestParcel, CreateVaultMarketSupplyBatchLabelRequestParcelFromJSON, CreateVaultMarketSupplyBatchLabelRequestParcelToJSON } from './CreateVaultMarketSupplyBatchLabelRequestParcel.ts';
export interface CreateVaultMarketSupplyBatchLabelRequest {
	parcel?: CreateVaultMarketSupplyBatchLabelRequestParcel | null;
}
export function CreateVaultMarketSupplyBatchLabelRequestFromJSON(json: any): CreateVaultMarketSupplyBatchLabelRequest {
	return CreateVaultMarketSupplyBatchLabelRequestFromJSONTyped(json, false);
}
export function CreateVaultMarketSupplyBatchLabelRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketSupplyBatchLabelRequest {
	if (json == null) return json;
	return {
		'parcel': !exists(json, 'parcel') ? undefined : CreateVaultMarketSupplyBatchLabelRequestParcelFromJSON(json['parcel']),
	};
}
export function CreateVaultMarketSupplyBatchLabelRequestToJSON(value?: CreateVaultMarketSupplyBatchLabelRequest | null): any {
	if (value == null) return value;
	return {
		'parcel': CreateVaultMarketSupplyBatchLabelRequestParcelToJSON(value.parcel),
	};
}
