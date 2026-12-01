import { CreateProductionDesignSpecRequest, CreateProductionDesignSpecRequestFromJSON, CreateProductionDesignSpecRequestToJSON } from './CreateProductionDesignSpecRequest.ts';
export interface CreateProductionEstimateRequest {
	spec: CreateProductionDesignSpecRequest;
	editionSize: any | null;
}
export function CreateProductionEstimateRequestFromJSON(json: any): CreateProductionEstimateRequest {
	return CreateProductionEstimateRequestFromJSONTyped(json, false);
}
export function CreateProductionEstimateRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateProductionEstimateRequest {
	if (json == null) return json;
	return {
		'spec': CreateProductionDesignSpecRequestFromJSON(json['spec']),
		'editionSize': json['editionSize'],
	};
}
export function CreateProductionEstimateRequestToJSON(value?: CreateProductionEstimateRequest | null): any {
	if (value == null) return value;
	return {
		'spec': CreateProductionDesignSpecRequestToJSON(value.spec),
		'editionSize': value.editionSize,
	};
}
