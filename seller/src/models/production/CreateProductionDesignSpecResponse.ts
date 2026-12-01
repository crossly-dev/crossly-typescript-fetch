import { CreateProductionDesignSpecResponsePrefs, CreateProductionDesignSpecResponsePrefsFromJSON, CreateProductionDesignSpecResponsePrefsToJSON } from './CreateProductionDesignSpecResponsePrefs.ts';
export interface CreateProductionDesignSpecResponse {
	prefs: CreateProductionDesignSpecResponsePrefs;
}
export function CreateProductionDesignSpecResponseFromJSON(json: any): CreateProductionDesignSpecResponse {
	return CreateProductionDesignSpecResponseFromJSONTyped(json, false);
}
export function CreateProductionDesignSpecResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateProductionDesignSpecResponse {
	if (json == null) return json;
	return {
		'prefs': CreateProductionDesignSpecResponsePrefsFromJSON(json['prefs']),
	};
}
export function CreateProductionDesignSpecResponseToJSON(value?: CreateProductionDesignSpecResponse | null): any {
	if (value == null) return value;
	return {
		'prefs': CreateProductionDesignSpecResponsePrefsToJSON(value.prefs),
	};
}
