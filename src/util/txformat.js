export default function removeSlugs(str) {
    return str?.replace(/-/g, ' ');// Replace - with space
}