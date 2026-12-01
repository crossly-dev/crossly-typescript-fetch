import { exists } from '../../runtime.ts';
import { UpdateVaultMarketPartnerMeRequestServicesItem, UpdateVaultMarketPartnerMeRequestServicesItemFromJSON, UpdateVaultMarketPartnerMeRequestServicesItemToJSON } from './UpdateVaultMarketPartnerMeRequestServicesItem.ts';
export interface UpdateVaultMarketPartnerMeRequest {
	postalCode?: string | null;
	hours?: { [key: string]: any; } | null;
	services?: Array<UpdateVaultMarketPartnerMeRequestServicesItem>;
	listed?: boolean;
}
export function UpdateVaultMarketPartnerMeRequestFromJSON(json: any): UpdateVaultMarketPartnerMeRequest {
	return UpdateVaultMarketPartnerMeRequestFromJSONTyped(json, false);
}
export function UpdateVaultMarketPartnerMeRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateVaultMarketPartnerMeRequest {
	if (json == null) return json;
	return {
		'postalCode': json['postalCode'] ?? undefined,
		'hours': json['hours'] ?? undefined,
		'services': !exists(json, 'services') ? undefined : ((json['services'] as Array<any>).map(UpdateVaultMarketPartnerMeRequestServicesItemFromJSON)),
		'listed': json['listed'] ?? undefined,
	};
}
export function UpdateVaultMarketPartnerMeRequestToJSON(value?: UpdateVaultMarketPartnerMeRequest | null): any {
	if (value == null) return value;
	return {
		'postalCode': value.postalCode,
		'hours': value.hours,
		'services': value.services === undefined ? undefined : ((value.services as Array<any>).map(UpdateVaultMarketPartnerMeRequestServicesItemToJSON)),
		'listed': value.listed,
	};
}
