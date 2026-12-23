// Every repair uses the same label in the painting, puzzle and cellar book.
const OrchardLog=[
 [
  'The pegs fit snugly. The press stands square again.',
  'The oak slats hold together under the iron bands.',
  'The handle turns easily now. The plate comes down nice and level.',
  'There’s a faint scent of apple in the old oak.',
  'Juice trickles into the basin. It smells like the first bite of a crisp apple.'
 ],
 [
  'The stool holds the heavy jar without a wobble.',
  'The basket hugs the glass again.',
  'We turn the jar in the light. Not a single crack.',
  'The cork sits snugly in the neck of the jar. The glass airlock fits right through it.',
  'Cider foams up under the glass. Over the next few weeks, the bubbles slow to a stop.'
 ],
 [
  'The still sits level on its brick hearth again.',
  'The curved pipe fits. It reaches all the way from the pot to the cooler.',
  'A warm reflection moves across a hundred tiny hammer marks.',
  'The little brass feet shine like new pennies.',
  'The first drops run clear. The old cellar book lists two casks. Which one is empty?'
 ],
 [
  'No more creaking from the corner.',
  'The hoops sit tight around the oak.',
  'By lantern light we can just make out the year on the old red seal.',
  'Two taps, one for each harvest.',
  'This year’s batch goes into the empty cask below. The one above holds apple brandy that’s been aging here for years.'
 ],
 [
  'We lay a cork on the bench. This time it stays put.',
  'The shelf sits level. We found a folded note wedged between the bench and the wall.',
  'We brush the dust off the note. In faded red ink, someone wrote “Save the first bottle for the longest night.”',
  'We dry the bottles with a linen cloth and line them up on the bench.',
  'We seal a bottle of the old apple brandy with a little red wax. It’s the longest night of the year.'
 ]
].map((row,i)=>row.map((note,k)=>({name:Works.label(i,6*k+6),parts:Array.from({length:5},(_,j)=>Works.label(i,6*k+j+1)),note})))
