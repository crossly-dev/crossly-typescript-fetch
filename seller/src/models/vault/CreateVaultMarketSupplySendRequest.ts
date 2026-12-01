import { exists } from '../../runtime.ts';
import { CreateVaultMarketSupplyBatchLabelRequestParcel, CreateVaultMarketSupplyBatchLabelRequestParcelFromJSON, CreateVaultMarketSupplyBatchLabelRequestParcelToJSON } from './CreateVaultMarketSupplyBatchLabelRequestParcel.ts';
import { CreateVaultMarketSupplySendRequestItems, CreateVaultMarketSupplySendRequestItemsFromJSON, CreateVaultMarketSupplySendRequestItemsToJSON } from './CreateVaultMarketSupplySendRequestItems.ts';
export interface CreateVaultMarketSupplySendRequest {
	items: Array<CreateVaultMarketSupplySendRequestItems>;
	autoListBps?: number | null;
	lendWhenIdle?: boolean;
	parcel?: CreateVaultMarketSupplyBatchLabelRequestParcel | null;
}
export function CreateVaultMarketSupplySendRequestFromJSON(json: any): CreateVaultMarketSupplySendRequest {
	return CreateVaultMarketSupplySendRequestFromJSONTyped(json, false);
}
export function CreateVaultMarketSupplySendRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketSupplySendRequest {
	if (json == null) return json;
	return {
		'items': ((json['items'] as Array<any>).map(CreateVaultMarketSupplySendRequestItemsFromJSON)),
		'autoListBps': json['autoListBps'] ?? undefined,
		'lendWhenIdle': json['lendWhenIdle'] ?? undefined,
		'parcel': !exists(json, 'parcel') ? undefined : CreateVaultMarketSupplyBatchLabelRequestParcelFromJSON(json['parcel']),
	};
}
export function CreateVaultMarketSupplySendRequestToJSON(value?: CreateVaultMarketSupplySendRequest | null): any {
	if (value == null) return value;
	return {
		'items': ((value.items as Array<any>).map(CreateVaultMarketSupplySendRequestItemsToJSON)),
		'autoListBps': value.autoListBps,
		'lendWhenIdle': value.lendWhenIdle,
		'parcel': CreateVaultMarketSupplyBatchLabelRequestParcelToJSON(value.parcel),
	};
}
