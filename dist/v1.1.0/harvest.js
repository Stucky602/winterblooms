// In bed order. These are short recollections, shown only after gathering a crop.
const gatherings=[
 'We picked the pods while they were still flat. The tiny peas barely show through.',
 'One hand held the vine while the other snapped off the slender beans.',
 'We caught these just as the pods filled out. The whole pod gives a little crunch.',
 'We picked the young pods below the scarlet flowers, before the strings grew tough.',
 'Two thumbs down the seam and a row of peas rolled into the bowl.',
 'A gentle twist freed each ripe tomato. The green ones can stay on the vine.',
 'We snipped the stems above the peppers. The branches bend so easily.',
 'We cut the glossy eggplants free with a short bit of stem above each green cap.',
 'We pinched the tips just above a pair of leaves. Two little shoots are waiting there.',
 'The low branches hid a handful of golden tomatoes under the leaves.',
 'We loosened the soil alongside the row and eased out a few straight roots.',
 'We lifted the soil from the side of the hill. One potato was hiding under another.',
 'We dug down beside the long roots so the tips would come out whole.',
 'We left a short tuft of red stems on each beet. The greens get a bowl of their own.',
 'A tug at the leaf bases brought up little red globes with white tails.',
 'We picked the fully red berries with their green caps still on.',
 'We cut a few stems just above a pair of leaves. The whole basket smells of mint.',
 'The smallest berries went into a shallow dish so the others wouldn’t crush them.',
 'We snipped a few flowering tips from the low mat, leaving the woody stems behind.',
 'We pinched off tender tips for tea. A brush of the leaves scented our sleeves.',
 'We clipped the stems above the cucumbers and left the climbing tendrils in place.',
 'A single cut near the crown freed each young squash. We saved the straight ones for the tart.',
 'We cut the stems a few inches above the hard rinds and carried the pumpkins from underneath.',
 'We slipped the shears under the broad leaves and cut each yellow squash at the stem.',
 'Once the striped skins hardened, we cut the fruit free with a short stem attached.',
 'We cut green tips from several branches and left the woody framework alone.',
 'We snipped the outside stalks near the base. The little center leaves can keep growing.',
 'We took a few soft leaves from each stem. They smell even stronger crushed.',
 'A few snips above the woody base gave us enough thyme for a loaf.',
 'We cut the curling scapes first. Weeks later, the lower leaves browned and we lifted the bulbs.',
 'We clipped the lemons close to the fruit so the stems wouldn’t scratch the others.',
 'A taste of the first orange told us when to pick the rest.',
 'The ripe figs drooped on their stems. We cupped each one before picking it.',
 'We cut the outer stalks near the base and left the heart of the plant growing.',
 'The first orange looked ordinary until we cut it open. Ruby slices for the cake.'
]
function harvestNote(i,j){
 const id=i*5+j
 return '<div class="cropNote">'+produce(id)+'<p>'+gatherings[id]+'</p></div>'
}
