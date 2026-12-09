// Merge into page metadata; never override deliberate noindex/private-page policy.
export function indexableRobots(existing={}) {
 if(existing.index===false) return existing
 return {...existing,'max-image-preview':'large'}
}
// Critical is a reviewed first-viewport image, not every banner/slide.
export function imageLoadingProps({critical=false,aboveFold=false}={}) {
 return {loading:critical||aboveFold?'eager':'lazy',fetchPriority:critical?'high':'auto'}
}
export function qualifiedRel(existing='',kind='editorial') {
 if(!['editorial','sponsored','ugc'].includes(kind)) throw new Error('Unknown link relationship')
 return [...new Set([...existing.split(/\s+/).filter(Boolean),...(kind==='editorial'?[]:[kind])])].join(' ')
}
