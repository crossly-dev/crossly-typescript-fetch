import { GetWorldExperienceDataUsageResponseDataDatastore, GetWorldExperienceDataUsageResponseDataDatastoreFromJSON, GetWorldExperienceDataUsageResponseDataDatastoreToJSON } from './GetWorldExperienceDataUsageResponseDataDatastore.ts';
import { GetWorldExperienceDataUsageResponseDataMemory, GetWorldExperienceDataUsageResponseDataMemoryFromJSON, GetWorldExperienceDataUsageResponseDataMemoryToJSON } from './GetWorldExperienceDataUsageResponseDataMemory.ts';
import { GetWorldExperienceDataUsageResponseDataMessaging, GetWorldExperienceDataUsageResponseDataMessagingFromJSON, GetWorldExperienceDataUsageResponseDataMessagingToJSON } from './GetWorldExperienceDataUsageResponseDataMessaging.ts';
export interface GetWorldExperienceDataUsageResponseData {
	ccu: number;
	servers: number;
	lifetimePlayers: number;
	datastore: GetWorldExperienceDataUsageResponseDataDatastore;
	memory: GetWorldExperienceDataUsageResponseDataMemory;
	messaging: GetWorldExperienceDataUsageResponseDataMessaging;
}
export function GetWorldExperienceDataUsageResponseDataFromJSON(json: any): GetWorldExperienceDataUsageResponseData {
	return GetWorldExperienceDataUsageResponseDataFromJSONTyped(json, false);
}
export function GetWorldExperienceDataUsageResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceDataUsageResponseData {
	if (json == null) return json;
	return {
		'ccu': json['ccu'],
		'servers': json['servers'],
		'lifetimePlayers': json['lifetimePlayers'],
		'datastore': GetWorldExperienceDataUsageResponseDataDatastoreFromJSON(json['datastore']),
		'memory': GetWorldExperienceDataUsageResponseDataMemoryFromJSON(json['memory']),
		'messaging': GetWorldExperienceDataUsageResponseDataMessagingFromJSON(json['messaging']),
	};
}
export function GetWorldExperienceDataUsageResponseDataToJSON(value?: GetWorldExperienceDataUsageResponseData | null): any {
	if (value == null) return value;
	return {
		'ccu': value.ccu,
		'servers': value.servers,
		'lifetimePlayers': value.lifetimePlayers,
		'datastore': GetWorldExperienceDataUsageResponseDataDatastoreToJSON(value.datastore),
		'memory': GetWorldExperienceDataUsageResponseDataMemoryToJSON(value.memory),
		'messaging': GetWorldExperienceDataUsageResponseDataMessagingToJSON(value.messaging),
	};
}
