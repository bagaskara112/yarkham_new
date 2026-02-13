/**
 * React Router Configuration
 * Centralized future flags for smooth v7 migration
 */

/**
 * Future flags to opt-in to v7 behavior early
 * This eliminates deprecation warnings and prepares for upgrade
 * @see https://reactrouter.com/v6/upgrading/future
 */
export const routerFutureConfig = {
    /** Wrap state updates in React.startTransition */
    v7_startTransition: true,
    /** New relative route resolution in splat routes */
    v7_relativeSplatPath: true,
} as const;

/**
 * Type for future config (useful for type safety)
 */
export type RouterFutureConfig = typeof routerFutureConfig;
