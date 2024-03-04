const { abs, sqrt, sin, cos, max, min, PI } = Math
export function getCircleRadianPoint (x: number, y: number, radius: any, radian: any): any {
    return [x + cos(radian) * radius, y + sin(radian) * radius]
}
  
export function observerDomResize(dom: any, callback: any) {
    const MutationObserver =
      window.MutationObserver ||
      //@ts-ignore
      window.WebKitMutationObserver ||
      //@ts-ignore
      window.MozMutationObserver
  
    const observer = new MutationObserver(callback)
  
    observer.observe(dom, {
      attributes: true,
      attributeFilter: ['style'],
      attributeOldValue: true
    })
  
    return observer
}

export function uuid (hasHyphen?: any) {
    return (hasHyphen ? 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx' : 'xxxxxxxxxxxx4xxxyxxxxxxxxxxxxxxx').replace(/[xy]/g, function (c) {
      const r = Math.random() * 16 | 0
      const v = c === 'x' ? r : (r & 0x3 | 0x8)
      return v.toString(16)
    })
}