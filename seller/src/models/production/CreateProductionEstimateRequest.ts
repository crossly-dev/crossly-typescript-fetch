import { exists, mapValues } from '../../runtime.ts';
import {
  CreateProductionDesignSpecRequest,
  CreateProductionDesignSpecRequestFromJSON,
  CreateProductionDesignSpecRequestFromJSONTyped,
  CreateProductionDesignSpecRequestToJSON,
} from './CreateProductionDesignSpecRequest.ts';

export interface CreateProductionEstimateRequest {
  spec: CreateProductionDesignSpecRequest;
  editionSize: any | null;
}

export function CreateProductionEstimateRequestFromJSON(json: any): CreateProductionEstimateRequest {
  return CreateProductionEstimateRequestFromJSONTyped(json, false);
}

export function CreateProductionEstimateRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateProductionEstimateRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'spec': CreateProductionDesignSpecRequestFromJSON(json['spec']),
    'editionSize': json['editionSize'],
  };
}

export function CreateProductionEstimateRequestToJSON(value?: CreateProductionEstimateRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'spec': CreateProductionDesignSpecRequestToJSON(value.spec),
    'editionSize': value.editionSize,
  };
}

