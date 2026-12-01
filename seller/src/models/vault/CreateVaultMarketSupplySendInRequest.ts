import { exists } from '../../runtime.ts';
import { CreateVaultMarketSupplyBatchLabelRequestParcel, CreateVaultMarketSupplyBatchLabelRequestParcelFromJSON, CreateVaultMarketSupplyBatchLabelRequestParcelToJSON } from './CreateVaultMarketSupplyBatchLabelRequestParcel.ts';
import { CreateVaultMarketSupplySendInRequestItems, CreateVaultMarketSupplySendInRequestItemsFromJSON, CreateVaultMarketSupplySendInRequestItemsToJSON } from './CreateVaultMarketSupplySendInRequestItems.ts';
export interface CreateVaultMarketSupplySendInRequest {
	items: Array<CreateVaultMarketSupplySendInRequestItems>;
	method: CreateVaultMarketSupplySendInRequestMethodEnum;
	partnerId?: string | null;
	insured?: boolean;
	parcel?: CreateVaultMarketSupplyBatchLabelRequestParcel | null;
}
export enum CreateVaultMarketSupplySendInRequestMethodEnum {
	Label = 'label',
	Dropoff = 'dropoff'
}
export function CreateVaultMarketSupplySendInRequestFromJSON(json: any): CreateVaultMarketSupplySendInRequest {
	return CreateVaultMarketSupplySendInRequestFromJSONTyped(json, false);
}
export function CreateVaultMarketSupplySendInRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketSupplySendInRequest {
	if (json == null) return json;
	return {
		'items': ((json['items'] as Array<any>).map(CreateVaultMarketSupplySendInRequestItemsFromJSON)),
		'method': json['method'],
		'partnerId': json['partnerId'] ?? undefined,
		'insured': json['insured'] ?? undefined,
		'parcel': !exists(json, 'parcel') ? undefined : CreateVaultMarketSupplyBatchLabelRequestParcelFromJSON(json['parcel']),
	};
}
export function CreateVaultMarketSupplySendInRequestToJSON(value?: CreateVaultMarketSupplySendInRequest | null): any {
	if (value == null) return value;
	return {
		'items': ((value.items as Array<any>).map(CreateVaultMarketSupplySendInRequestItemsToJSON)),
		'method': value.method,
		'partnerId': value.partnerId,
		'insured': value.insured,
		'parcel': CreateVaultMarketSupplyBatchLabelRequestParcelToJSON(value.parcel),
	};
}
