import { CreateWorldInteractiveDesignSubmitResponseDataVersion, CreateWorldInteractiveDesignSubmitResponseDataVersionFromJSON, CreateWorldInteractiveDesignSubmitResponseDataVersionToJSON } from './CreateWorldInteractiveDesignSubmitResponseDataVersion.ts';
export interface CreateWorldInteractiveDesignSubmitResponseData {
	version: CreateWorldInteractiveDesignSubmitResponseDataVersion;
	cosmeticId: string;
}
export function CreateWorldInteractiveDesignSubmitResponseDataFromJSON(json: any): CreateWorldInteractiveDesignSubmitResponseData {
	return CreateWorldInteractiveDesignSubmitResponseDataFromJSONTyped(json, false);
}
export function CreateWorldInteractiveDesignSubmitResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldInteractiveDesignSubmitResponseData {
	if (json == null) return json;
	return {
		'version': CreateWorldInteractiveDesignSubmitResponseDataVersionFromJSON(json['version']),
		'cosmeticId': json['cosmeticId'],
	};
}
export function CreateWorldInteractiveDesignSubmitResponseDataToJSON(value?: CreateWorldInteractiveDesignSubmitResponseData | null): any {
	if (value == null) return value;
	return {
		'version': CreateWorldInteractiveDesignSubmitResponseDataVersionToJSON(value.version),
		'cosmeticId': value.cosmeticId,
	};
}
