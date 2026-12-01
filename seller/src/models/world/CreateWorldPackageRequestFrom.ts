export interface CreateWorldPackageRequestFrom {
	experienceId: string;
	placeId: string;
	nodeId: string;
}
export function CreateWorldPackageRequestFromFromJSON(json: any): CreateWorldPackageRequestFrom {
	return CreateWorldPackageRequestFromFromJSONTyped(json, false);
}
export function CreateWorldPackageRequestFromFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldPackageRequestFrom {
	if (json == null) return json;
	return {
		'experienceId': json['experienceId'],
		'placeId': json['placeId'],
		'nodeId': json['nodeId'],
	};
}
export function CreateWorldPackageRequestFromToJSON(value?: CreateWorldPackageRequestFrom | null): any {
	if (value == null) return value;
	return {
		'experienceId': value.experienceId,
		'placeId': value.placeId,
		'nodeId': value.nodeId,
	};
}
