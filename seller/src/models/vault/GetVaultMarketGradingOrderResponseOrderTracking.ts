import { exists } from '../../runtime.ts';
import { GetVaultMarketGradingOrderResponseOrderTrackingSendIn, GetVaultMarketGradingOrderResponseOrderTrackingSendInFromJSON, GetVaultMarketGradingOrderResponseOrderTrackingSendInToJSON } from './GetVaultMarketGradingOrderResponseOrderTrackingSendIn.ts';
export interface GetVaultMarketGradingOrderResponseOrderTracking {
	sendIn?: GetVaultMarketGradingOrderResponseOrderTrackingSendIn | null;
	graderOrderNumber?: string | null;
	toGrader?: string | null;
	backToVault?: string | null;
}
export function GetVaultMarketGradingOrderResponseOrderTrackingFromJSON(json: any): GetVaultMarketGradingOrderResponseOrderTracking {
	return GetVaultMarketGradingOrderResponseOrderTrackingFromJSONTyped(json, false);
}
export function GetVaultMarketGradingOrderResponseOrderTrackingFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketGradingOrderResponseOrderTracking {
	if (json == null) return json;
	return {
		'sendIn': !exists(json, 'sendIn') ? undefined : GetVaultMarketGradingOrderResponseOrderTrackingSendInFromJSON(json['sendIn']),
		'graderOrderNumber': json['graderOrderNumber'] ?? undefined,
		'toGrader': json['toGrader'] ?? undefined,
		'backToVault': json['backToVault'] ?? undefined,
	};
}
export function GetVaultMarketGradingOrderResponseOrderTrackingToJSON(value?: GetVaultMarketGradingOrderResponseOrderTracking | null): any {
	if (value == null) return value;
	return {
		'sendIn': GetVaultMarketGradingOrderResponseOrderTrackingSendInToJSON(value.sendIn),
		'graderOrderNumber': value.graderOrderNumber,
		'toGrader': value.toGrader,
		'backToVault': value.backToVault,
	};
}
