export interface ListSpatialStreetMineItem {
	id: string;
	slug: string;
	name: string;
	admission: string;
	status: string;
	/** Upkeep clock (shared deedStatus) once founded, else null. */
	upkeep?: string | null;
	paidThrough?: string | null;
	priceCents: number;
	maintenanceWeeklyCents: number;
	plotCount: number;
	occupied: number;
	reviewNote?: string | null;
	foundedAt?: string | null;
	/** Applications waiting on the owner (street-admissions.ts). */
	pendingApplications: number;
}
export function ListSpatialStreetMineItemFromJSON(json: any): ListSpatialStreetMineItem {
	return ListSpatialStreetMineItemFromJSONTyped(json, false);
}
export function ListSpatialStreetMineItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListSpatialStreetMineItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'slug': json['slug'],
		'name': json['name'],
		'admission': json['admission'],
		'status': json['status'],
		'upkeep': json['upkeep'] ?? undefined,
		'paidThrough': json['paidThrough'] ?? undefined,
		'priceCents': json['priceCents'],
		'maintenanceWeeklyCents': json['maintenanceWeeklyCents'],
		'plotCount': json['plotCount'],
		'occupied': json['occupied'],
		'reviewNote': json['reviewNote'] ?? undefined,
		'foundedAt': json['foundedAt'] ?? undefined,
		'pendingApplications': json['pendingApplications'],
	};
}
export function ListSpatialStreetMineItemToJSON(value?: ListSpatialStreetMineItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'slug': value.slug,
		'name': value.name,
		'admission': value.admission,
		'status': value.status,
		'upkeep': value.upkeep,
		'paidThrough': value.paidThrough,
		'priceCents': value.priceCents,
		'maintenanceWeeklyCents': value.maintenanceWeeklyCents,
		'plotCount': value.plotCount,
		'occupied': value.occupied,
		'reviewNote': value.reviewNote,
		'foundedAt': value.foundedAt,
		'pendingApplications': value.pendingApplications,
	};
}
