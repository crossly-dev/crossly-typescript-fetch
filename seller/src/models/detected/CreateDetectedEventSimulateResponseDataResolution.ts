import { CreateDetectedEventSimulateResponseDataResolutionMatched, CreateDetectedEventSimulateResponseDataResolutionMatchedFromJSON, CreateDetectedEventSimulateResponseDataResolutionMatchedToJSON } from './CreateDetectedEventSimulateResponseDataResolutionMatched.ts';
import { CreateDetectedEventSimulateResponseDataResolutionShadowed, CreateDetectedEventSimulateResponseDataResolutionShadowedFromJSON, CreateDetectedEventSimulateResponseDataResolutionShadowedToJSON } from './CreateDetectedEventSimulateResponseDataResolutionShadowed.ts';
import { CreateDetectedEventSimulateResponseDataResolutionTrace, CreateDetectedEventSimulateResponseDataResolutionTraceFromJSON, CreateDetectedEventSimulateResponseDataResolutionTraceToJSON } from './CreateDetectedEventSimulateResponseDataResolutionTrace.ts';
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
	if (json == null) return json;
	return {
		'matched': ((json['matched'] as Array<any>).map(CreateDetectedEventSimulateResponseDataResolutionMatchedFromJSON)),
		'winnerId': json['winnerId'] ?? undefined,
		'shadowed': ((json['shadowed'] as Array<any>).map(CreateDetectedEventSimulateResponseDataResolutionShadowedFromJSON)),
		'trace': ((json['trace'] as Array<any>).map(CreateDetectedEventSimulateResponseDataResolutionTraceFromJSON)),
	};
}
export function CreateDetectedEventSimulateResponseDataResolutionToJSON(value?: CreateDetectedEventSimulateResponseDataResolution | null): any {
	if (value == null) return value;
	return {
		'matched': ((value.matched as Array<any>).map(CreateDetectedEventSimulateResponseDataResolutionMatchedToJSON)),
		'winnerId': value.winnerId,
		'shadowed': ((value.shadowed as Array<any>).map(CreateDetectedEventSimulateResponseDataResolutionShadowedToJSON)),
		'trace': ((value.trace as Array<any>).map(CreateDetectedEventSimulateResponseDataResolutionTraceToJSON)),
	};
}
