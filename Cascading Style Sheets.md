Cascading Style Sheets:

it is a language that is used to describe the style of a web document.

it helps in designing the style of html pages with additional style sheets or inner style tags.



Basic Syntax:

h1{

 		color:red;

   }



h1: selector

color: property

red: value



Methods to apply styles:

The CSS styles can be applied in three ways

1.In-line

2.Style tag

3.Extreme style sheets



In-line:

the style is mentioned as an attribute in the corresponding element tag to style is to be applied



Style tag:

<style> h1{color:red;}</style>



External Style Sheet:

the style is written in an external stylesheet with a filename and extension of .css

the .css file is then linked to the html file with a link tag written inside the head tag in html file

<link rel="stylesheet" href="">



Color property:

used to set the color of the foreground

color:red

color:pink

color:yellow



Background color:

to change the whole line

h1{background-color:}

to change the text highlighting only

span{background-color:}



Color Systems:

instead of specifying the color names, we cam select any color from the color spectrum using the following methods

RGB

Hexadecimal



RGB:

a value between 0 and 255 is give for the three primary colors, red, green, and blue according to the intensity we require





Hexadecimal:

similar to RGB but in this method 2-digit hexadecimal values (00-ff) is given to the three primary colors.



Selectors:

universal selector

{} applies to all elements in the document

Element selector

h1{} applies to all the elements in the document of the type h1

ID selector

anyID{} applies to a single element with the unique id

Class selector

myClass{} applies to all elements with case myClass



Text properties - Text align

Used to align the text within the element

text align left

text align right

text align center

text align justify



Text properties - Text decoration

used to put an underline, overline or strike through on the text

text decoration: underline

text decoration: overline

text decoration: line-through

text decoration: none



Text properties - Font weight

used to define how bold or thick the text should be

font-weight normal/bold/bolder/lighter

the font weight can also be defined as a numerical value between 100 and 900

font-weight 100

font-weight 300

font-weight 900



Text properties - Line Height:

used to adjust the line spacing in the web document

line height 2px;

line height 3;

line height normal;



Text properties - Text Transform:

used to convert the text to uppercase or lowercase or to capitalize

text-transform uppercase;

text-transform lowercase;

text-transform capitalize;

text-transform none;



Border Shorthand:

border: 2px solid brown

three values are assigned for the border property

first value is border-width

second values is border-style

third value is border-color





Padding:

used to set the spacing between the content text and element border

padding-top: 2px:

padding-right: 2px;

padding-left: 2px;

padding-bottom: 2px;



Padding Shorthand:

padding 2px 3px 1px 4px;

used to set the padding in all directions with one property

four values are written as given above in clockwise direction starting from top

top

bottom

left

right

padding 4px;

if a single value is provided the same is applied in all directions



Margin:

used to set the spacing between two elements

margin-top 2px;

margin-right 2px;

margin-bottom 2px;

margin-left 2px;



Background size:

background-size: cover;

background-size: contain;

background-size: auto;



Image filters:

filter-blur(1px);

filter:grayscale(100%);

filter:sepia(100%);

filter:opacity(0,1);

filter:drop-hadow(8px 8px black);

filter:saturate(500%);



Media Queries:

CSS media queries allow you to apply different styles depending on the characteristics of the device or viewport such as its width.

They enable responsive design ensuring your page looks good on both small and large screens.



Animation Properties:

animation-name

animation-duration

animation-timing-function

animation-delay

animation-iteration-count

animation-direction

