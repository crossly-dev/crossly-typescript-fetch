import { exists, mapValues } from '../../runtime.ts';
import {
  CreateDetectedEventSimulateResponseDataResolutionMatched,
  CreateDetectedEventSimulateResponseDataResolutionMatchedFromJSON,
  CreateDetectedEventSimulateResponseDataResolutionMatchedFromJSONTyped,
  CreateDetectedEventSimulateResponseDataResolutionMatchedToJSON,
} from './CreateDetectedEventSimulateResponseDataResolutionMatched.ts';
import {
  CreateDetectedEventSimulateResponseDataResolutionShadowed,
  CreateDetectedEventSimulateResponseDataResolutionShadowedFromJSON,
  CreateDetectedEventSimulateResponseDataResolutionShadowedFromJSONTyped,
  CreateDetectedEventSimulateResponseDataResolutionShadowedToJSON,
} from './CreateDetectedEventSimulateResponseDataResolutionShadowed.ts';
import {
  CreateDetectedEventSimulateResponseDataResolutionTrace,
  CreateDetectedEventSimulateResponseDataResolutionTraceFromJSON,
  CreateDetectedEventSimulateResponseDataResolutionTraceFromJSONTyped,
  CreateDetectedEventSimulateResponseDataResolutionTraceToJSON,
} from './CreateDetectedEventSimulateResponseDataResolutionTrace.ts';

export interface CreateDetectedEventSimulateResponseDataResolution {
  matched: Array<CreateDetectedEventSimulateResponseDataResolutionMatched>;
  winnerId?: string | null;
  shadowed: Array<CreateDetectedEventSimulateResponseDataResolutionShadowed>;
  trace: Array<CreateDetectedEventSimulateResponseDataResolutionTrace>;
}

export function CreateDetectedEventSimulateResponseDataResolutionFromJSON(json: any): CreateDetectedEventSimulateResponseDataResolution {
  return CreateDetectedEventSimulateResponseDataResolutionFromJSONTyped(json, false);
}

export function CreateDetectedEventSimulateResponseDataResolutionFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDetectedEventSimulateResponseDataResolution {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'matched': ((json['matched'] as Array<any>).map(CreateDetectedEventSimulateResponseDataResolutionMatchedFromJSON)),
    'winnerId': !exists(json, 'winnerId') ? undefined : json['winnerId'],
    'shadowed': ((json['shadowed'] as Array<any>).map(CreateDetectedEventSimulateResponseDataResolutionShadowedFromJSON)),
    'trace': ((json['trace'] as Array<any>).map(CreateDetectedEventSimulateResponseDataResolutionTraceFromJSON)),
  };
}

export function CreateDetectedEventSimulateResponseDataResolutionToJSON(value?: CreateDetectedEventSimulateResponseDataResolution | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'matched': ((value.matched as Array<any>).map(CreateDetectedEventSimulateResponseDataResolutionMatchedToJSON)),
    'winnerId': value.winnerId,
    'shadowed': ((value.shadowed as Array<any>).map(CreateDetectedEventSimulateResponseDataResolutionShadowedToJSON)),
    'trace': ((value.trace as Array<any>).map(CreateDetectedEventSimulateResponseDataResolutionTraceToJSON)),
  };
}

