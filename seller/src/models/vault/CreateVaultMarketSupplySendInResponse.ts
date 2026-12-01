import { exists } from '../../runtime.ts';
import { CreateVaultMarketSupplySendInResponseOneOfPartner, CreateVaultMarketSupplySendInResponseOneOfPartnerFromJSON, CreateVaultMarketSupplySendInResponseOneOfPartnerToJSON } from './CreateVaultMarketSupplySendInResponseOneOfPartner.ts';
import { InventoryItemIdReason, InventoryItemIdReasonFromJSON, InventoryItemIdReasonToJSON } from '../common/InventoryItemIdReason.ts';
export interface CreateVaultMarketSupplySendInResponse {
	method: CreateVaultMarketSupplySendInResponseMethodEnum;
	dropoffCode?: string | null;
	partner?: CreateVaultMarketSupplySendInResponseOneOfPartner | null;
	batchId?: any | null;
	created: any | null;
	skipped: Array<InventoryItemIdReason>;
	label?: any | null;
	labelError?: any | null;
	storefrontId?: string | null;
}
export enum CreateVaultMarketSupplySendInResponseMethodEnum {
	Label = 'label',
	Dropoff = 'dropoff'
}
export function CreateVaultMarketSupplySendInResponseFromJSON(json: any): CreateVaultMarketSupplySendInResponse {
	return CreateVaultMarketSupplySendInResponseFromJSONTyped(json, false);
}
export function CreateVaultMarketSupplySendInResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketSupplySendInResponse {
	if (json == null) return json;
	return {
		'method': json['method'],
		'dropoffCode': json['dropoffCode'] ?? undefined,
		'partner': !exists(json, 'partner') ? undefined : CreateVaultMarketSupplySendInResponseOneOfPartnerFromJSON(json['partner']),
		'batchId': json['batchId'] ?? undefined,
		'created': json['created'],
		'skipped': ((json['skipped'] as Array<any>).map(InventoryItemIdReasonFromJSON)),
		'label': json['label'] ?? undefined,
		'labelError': json['labelError'] ?? undefined,
		'storefrontId': json['storefrontId'] ?? undefined,
	};
}
export function CreateVaultMarketSupplySendInResponseToJSON(value?: CreateVaultMarketSupplySendInResponse | null): any {
	if (value == null) return value;
	return {
		'method': value.method,
		'dropoffCode': value.dropoffCode,
		'partner': CreateVaultMarketSupplySendInResponseOneOfPartnerToJSON(value.partner),
		'batchId': value.batchId,
		'created': value.created,
		'skipped': ((value.skipped as Array<any>).map(InventoryItemIdReasonToJSON)),
		'label': value.label,
		'labelError': value.labelError,
		'storefrontId': value.storefrontId,
	};
}
