import { GetDeviceOverviewResponseDataDesktopComputers, GetDeviceOverviewResponseDataDesktopComputersFromJSON, GetDeviceOverviewResponseDataDesktopComputersToJSON } from './GetDeviceOverviewResponseDataDesktopComputers.ts';
export interface GetDeviceOverviewResponseDataPrint {
	agents: Array<GetDeviceOverviewResponseDataDesktopComputers>;
}
export function GetDeviceOverviewResponseDataPrintFromJSON(json: any): GetDeviceOverviewResponseDataPrint {
	return GetDeviceOverviewResponseDataPrintFromJSONTyped(json, false);
}
export function GetDeviceOverviewResponseDataPrintFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDeviceOverviewResponseDataPrint {
	if (json == null) return json;
	return {
		'agents': ((json['agents'] as Array<any>).map(GetDeviceOverviewResponseDataDesktopComputersFromJSON)),
	};
}
export function GetDeviceOverviewResponseDataPrintToJSON(value?: GetDeviceOverviewResponseDataPrint | null): any {
	if (value == null) return value;
	return {
		'agents': ((value.agents as Array<any>).map(GetDeviceOverviewResponseDataDesktopComputersToJSON)),
	};
}
