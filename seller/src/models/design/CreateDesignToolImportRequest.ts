export interface CreateDesignToolImportRequest {
	file?: string;
	nodeIds?: Array<string>;
	tool: string;
	use: CreateDesignToolImportRequestUseEnum;
	design?: string;
}
export enum CreateDesignToolImportRequestUseEnum {
	Ads = 'ads',
	Branding = 'branding',
	Lookbooks = 'lookbooks',
	SiteEditor = 'site-editor',
	ShareCards = 'share-cards'
}
export function CreateDesignToolImportRequestFromJSON(json: any): CreateDesignToolImportRequest {
	return CreateDesignToolImportRequestFromJSONTyped(json, false);
}
export function CreateDesignToolImportRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDesignToolImportRequest {
	if (json == null) return json;
	return {
		'file': json['file'] ?? undefined,
		'nodeIds': json['nodeIds'] ?? undefined,
		'tool': json['tool'],
		'use': json['use'],
		'design': json['design'] ?? undefined,
	};
}
export function CreateDesignToolImportRequestToJSON(value?: CreateDesignToolImportRequest | null): any {
	if (value == null) return value;
	return {
		'file': value.file,
		'nodeIds': value.nodeIds,
		'tool': value.tool,
		'use': value.use,
		'design': value.design,
	};
}
