import { GetWorldInteractiveDesignResponseDataValidationStats, GetWorldInteractiveDesignResponseDataValidationStatsFromJSON, GetWorldInteractiveDesignResponseDataValidationStatsToJSON } from './GetWorldInteractiveDesignResponseDataValidationStats.ts';
import { LineMessage, LineMessageFromJSON, LineMessageToJSON } from '../common/LineMessage.ts';
export interface CreateWorldInteractiveDesignCheckResponseData {
	ok: boolean;
	errors: Array<LineMessage>;
	warnings: Array<LineMessage>;
	stats: GetWorldInteractiveDesignResponseDataValidationStats;
	dryRun?: string | null;
}
export function CreateWorldInteractiveDesignCheckResponseDataFromJSON(json: any): CreateWorldInteractiveDesignCheckResponseData {
	return CreateWorldInteractiveDesignCheckResponseDataFromJSONTyped(json, false);
}
export function CreateWorldInteractiveDesignCheckResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldInteractiveDesignCheckResponseData {
	if (json == null) return json;
	return {
		'ok': json['ok'],
		'errors': ((json['errors'] as Array<any>).map(LineMessageFromJSON)),
		'warnings': ((json['warnings'] as Array<any>).map(LineMessageFromJSON)),
		'stats': GetWorldInteractiveDesignResponseDataValidationStatsFromJSON(json['stats']),
		'dryRun': json['dryRun'] ?? undefined,
	};
}
export function CreateWorldInteractiveDesignCheckResponseDataToJSON(value?: CreateWorldInteractiveDesignCheckResponseData | null): any {
	if (value == null) return value;
	return {
		'ok': value.ok,
		'errors': ((value.errors as Array<any>).map(LineMessageToJSON)),
		'warnings': ((value.warnings as Array<any>).map(LineMessageToJSON)),
		'stats': GetWorldInteractiveDesignResponseDataValidationStatsToJSON(value.stats),
		'dryRun': value.dryRun,
	};
}
