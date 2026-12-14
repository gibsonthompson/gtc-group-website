// Shared between the booking page (server) and the booking form (client)
export const FLEET_SIZES = ['Under 20 trucks', '20 to 49 trucks', '50 to 100 trucks', '101 to 200 trucks', '200+ trucks']

// Maps a truck count (from the homepage estimator) to a fleet size option
export function fleetSizeFor(trucks: number) {
  if (!trucks || trucks < 1) return ''
  if (trucks < 20) return FLEET_SIZES[0]
  if (trucks < 50) return FLEET_SIZES[1]
  if (trucks <= 100) return FLEET_SIZES[2]
  if (trucks <= 200) return FLEET_SIZES[3]
  return FLEET_SIZES[4]
}
