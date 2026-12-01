import { exists } from '../../runtime.ts';
import { GetProductionDesignPrefResponsePrefs, GetProductionDesignPrefResponsePrefsFromJSON, GetProductionDesignPrefResponsePrefsToJSON } from './GetProductionDesignPrefResponsePrefs.ts';
export interface GetProductionDesignPrefResponse {
	prefs?: GetProductionDesignPrefResponsePrefs | null;
}
export function GetProductionDesignPrefResponseFromJSON(json: any): GetProductionDesignPrefResponse {
	return GetProductionDesignPrefResponseFromJSONTyped(json, false);
}
export function GetProductionDesignPrefResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetProductionDesignPrefResponse {
	if (json == null) return json;
	return {
		'prefs': !exists(json, 'prefs') ? undefined : GetProductionDesignPrefResponsePrefsFromJSON(json['prefs']),
	};
}
export function GetProductionDesignPrefResponseToJSON(value?: GetProductionDesignPrefResponse | null): any {
	if (value == null) return value;
	return {
		'prefs': GetProductionDesignPrefResponsePrefsToJSON(value.prefs),
	};
}
