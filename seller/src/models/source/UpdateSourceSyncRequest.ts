import { exists } from '../../runtime.ts';
import { UpdateSourceSyncRequestSourceOwnedFieldsItem, UpdateSourceSyncRequestSourceOwnedFieldsItemFromJSON, UpdateSourceSyncRequestSourceOwnedFieldsItemToJSON } from './UpdateSourceSyncRequestSourceOwnedFieldsItem.ts';
export interface UpdateSourceSyncRequest {
	enabled?: boolean;
	sourceOwnedFields?: Array<UpdateSourceSyncRequestSourceOwnedFieldsItem>;
	importNewProducts?: boolean;
	onSourceDelete?: UpdateSourceSyncRequestOnSourceDeleteEnum;
	autoExportEnabled?: boolean;
	autoExportPlatforms?: Array<string>;
}
export enum UpdateSourceSyncRequestOnSourceDeleteEnum {
	DelistEverywhere = 'delist_everywhere',
	SourceOnly = 'source_only'
}
export function UpdateSourceSyncRequestFromJSON(json: any): UpdateSourceSyncRequest {
	return UpdateSourceSyncRequestFromJSONTyped(json, false);
}
export function UpdateSourceSyncRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateSourceSyncRequest {
	if (json == null) return json;
	return {
		'enabled': json['enabled'] ?? undefined,
		'sourceOwnedFields': !exists(json, 'sourceOwnedFields') ? undefined : ((json['sourceOwnedFields'] as Array<any>).map(UpdateSourceSyncRequestSourceOwnedFieldsItemFromJSON)),
		'importNewProducts': json['importNewProducts'] ?? undefined,
		'onSourceDelete': json['onSourceDelete'] ?? undefined,
		'autoExportEnabled': json['autoExportEnabled'] ?? undefined,
		'autoExportPlatforms': json['autoExportPlatforms'] ?? undefined,
	};
}
export function UpdateSourceSyncRequestToJSON(value?: UpdateSourceSyncRequest | null): any {
	if (value == null) return value;
	return {
		'enabled': value.enabled,
		'sourceOwnedFields': value.sourceOwnedFields === undefined ? undefined : ((value.sourceOwnedFields as Array<any>).map(UpdateSourceSyncRequestSourceOwnedFieldsItemToJSON)),
		'importNewProducts': value.importNewProducts,
		'onSourceDelete': value.onSourceDelete,
		'autoExportEnabled': value.autoExportEnabled,
		'autoExportPlatforms': value.autoExportPlatforms,
	};
}
