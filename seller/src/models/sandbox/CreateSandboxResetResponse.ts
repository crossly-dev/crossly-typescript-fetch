import { CreateSandboxResetResponseSeed, CreateSandboxResetResponseSeedFromJSON, CreateSandboxResetResponseSeedToJSON } from './CreateSandboxResetResponseSeed.ts';
import { CreateSandboxResetResponseSeller, CreateSandboxResetResponseSellerFromJSON, CreateSandboxResetResponseSellerToJSON } from './CreateSandboxResetResponseSeller.ts';
export interface CreateSandboxResetResponse {
	seller: CreateSandboxResetResponseSeller;
	seed: CreateSandboxResetResponseSeed;
}
export function CreateSandboxResetResponseFromJSON(json: any): CreateSandboxResetResponse {
	return CreateSandboxResetResponseFromJSONTyped(json, false);
}
export function CreateSandboxResetResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSandboxResetResponse {
	if (json == null) return json;
	return {
		'seller': CreateSandboxResetResponseSellerFromJSON(json['seller']),
		'seed': CreateSandboxResetResponseSeedFromJSON(json['seed']),
	};
}
export function CreateSandboxResetResponseToJSON(value?: CreateSandboxResetResponse | null): any {
	if (value == null) return value;
	return {
		'seller': CreateSandboxResetResponseSellerToJSON(value.seller),
		'seed': CreateSandboxResetResponseSeedToJSON(value.seed),
	};
}
