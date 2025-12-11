
export const Lamb = {
  revelations: 0,
  madness: 0,
  resetAfterDeath: function(): void {
    if (madness < 10000) { madness++; }
    
  },
  
}
