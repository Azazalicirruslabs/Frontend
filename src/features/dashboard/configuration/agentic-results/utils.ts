/**
 * Utility functions for the agentic results page
 */

/**
 * Get color based on score value
 * @param score - Score value (0-1 or null/undefined)
 * @param inverted - If true, inverts the color logic (for error rates)
 * @returns Color hex code
 */
export const getScoreColor = (
    score: number | null | undefined,
    inverted = false
): string => {
    if (score == null) return '#64748b';
    const val = inverted ? 1 - score : score;
    if (val >= 0.9) return '#10b981'; // Green
    if (val >= 0.75) return '#22c55e'; // Light green
    if (val >= 0.6) return '#f59e0b'; // Orange
    if (val >= 0.4) return '#ef4444'; // Red
    return '#dc2626'; // Dark red
};

/**
 * Format number as percentage
 * @param val - Number value (0-1 or null/undefined)
 * @returns Formatted percentage string
 */
export const formatPercent = (val: number | null | undefined): string => {
    if (val == null) return 'N/A';
    return `${(val * 100).toFixed(1)}%`;
};

/**
 * Format number with specified decimals
 * @param val - Number value or null/undefined
 * @param decimals - Number of decimal places (default: 1)
 * @returns Formatted number string
 */
export const formatNumber = (
    val: number | null | undefined,
    decimals = 1
): string => {
    if (val == null) return 'N/A';
    return val.toFixed(decimals);
};
