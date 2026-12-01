import { GetDeviceOverviewResponseDataDesktopComputers, GetDeviceOverviewResponseDataDesktopComputersFromJSON, GetDeviceOverviewResponseDataDesktopComputersToJSON } from './GetDeviceOverviewResponseDataDesktopComputers.ts';
export interface GetDeviceOverviewResponseDataDesktop {
	computers: Array<GetDeviceOverviewResponseDataDesktopComputers>;
}
export function GetDeviceOverviewResponseDataDesktopFromJSON(json: any): GetDeviceOverviewResponseDataDesktop {
	return GetDeviceOverviewResponseDataDesktopFromJSONTyped(json, false);
}
export function GetDeviceOverviewResponseDataDesktopFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDeviceOverviewResponseDataDesktop {
	if (json == null) return json;
	return {
		'computers': ((json['computers'] as Array<any>).map(GetDeviceOverviewResponseDataDesktopComputersFromJSON)),
	};
}
export function GetDeviceOverviewResponseDataDesktopToJSON(value?: GetDeviceOverviewResponseDataDesktop | null): any {
	if (value == null) return value;
	return {
		'computers': ((value.computers as Array<any>).map(GetDeviceOverviewResponseDataDesktopComputersToJSON)),
	};
}
