export const timeAgo = (dateString) => {
    const diffMs = new Date() - new Date(dateString);
    const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    if (days === 0) return "Today";
    if (days === 1) return "1 day ago";
    return `${days} days ago`;

};

export default timeAgo;