export interface CreateWorldExperienceExperimentShipRequest {
	variant: string;
}
export function CreateWorldExperienceExperimentShipRequestFromJSON(json: any): CreateWorldExperienceExperimentShipRequest {
	return CreateWorldExperienceExperimentShipRequestFromJSONTyped(json, false);
}
export function CreateWorldExperienceExperimentShipRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceExperimentShipRequest {
	if (json == null) return json;
	return {
		'variant': json['variant'],
	};
}
export function CreateWorldExperienceExperimentShipRequestToJSON(value?: CreateWorldExperienceExperimentShipRequest | null): any {
	if (value == null) return value;
	return {
		'variant': value.variant,
	};
}
