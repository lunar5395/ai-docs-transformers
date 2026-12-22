import"../chunks/DsnmJJEf.js";import{i as _,h as V,C as H,H as l,a,E as q,s as K}from"../chunks/gt1rH2aQ.js";import{p as D,o as L,s,f as P,a as E,b as O,c as S,n as $}from"../chunks/BovLmb3z.js";const ss='{"title":"Mask generation","local":"mask-generation","sections":[{"title":"Mask Generation Pipeline","local":"mask-generation-pipeline","sections":[],"depth":2},{"title":"Model Inference","local":"model-inference","sections":[{"title":"Point Prompting","local":"point-prompting","sections":[],"depth":3},{"title":"Box Prompting","local":"box-prompting","sections":[],"depth":3}],"depth":2},{"title":"Fine-tuning for Mask Generation","local":"fine-tuning-for-mask-generation","sections":[],"depth":2}],"depth":1}';var as=S('<meta name="hf:doc:metadata"/>'),ls=S(`<p></p> <!> <!> <p>Mask generation is the task of generating semantically meaningful masks for an image.
This task is very similar to <a href="semantic_segmentation">image segmentation</a>, but many differences exist. Image segmentation models are trained on labeled datasets and are limited to the classes they have seen during training; they return a set of masks and corresponding classes, given an image.</p> <p>Mask generation models are trained on large amounts of data and operate in two modes.</p> <ul><li>Prompting mode: In this mode, the model takes in an image and a prompt, where a prompt can be a 2D point location (XY coordinates) in the image within an object or a bounding box surrounding an object. In prompting mode, the model only returns the mask over the object
that the prompt is pointing out.</li> <li>Segment Everything mode: In segment everything, given an image, the model generates every mask in the image. To do so, a grid of points is generated and overlaid on the image for inference.</li> <li>Video Inference: The model accepts a video, and a point or box prompt in a video frame, which is tracked throughout the video. You can get more information on how to do video inference by following <a href="../model_doc/sam2">SAM 2 docs</a>.</li></ul> <p>Mask generation task is supported by <a href="../model_doc/sam">Segment Anything Model (SAM)</a> and <a href="../model_doc/sam2">Segment Anything Model 2 (SAM2)</a>, while video inference is supported by <a href="../model_doc/sam2">Segment Anything Model 2 (SAM2)</a>. SAM is a powerful model that consists of a Vision Transformer-based image encoder, a prompt encoder, and a two-way transformer mask decoder. Images and prompts are encoded, and the decoder takes these embeddings and generates valid masks. Meanwhile, SAM 2 extends SAM by adding a memory module to track the masks.</p> <div class="flex justify-center"><img src="https://huggingface.co/datasets/huggingface/documentation-images/resolve/main/transformers/tasks/sam.png" alt="SAM Architecture"/></div> <p>SAM serves as a powerful foundation model for segmentation as it has large data coverage. It is trained on <a href="https://ai.meta.com/datasets/segment-anything/" rel="nofollow">SA-1B</a>, a dataset with 1 million images and 1.1 billion masks.</p> <p>In this guide, you will learn how to:</p> <ul><li>Infer in segment everything mode with batching,</li> <li>Infer in point prompting mode,</li> <li>Infer in box prompting mode.</li></ul> <p>First, let’s install <code>transformers</code>:</p> <!> <!> <p>The easiest way to infer mask generation models is to use the <code>mask-generation</code> pipeline.</p> <!> <p>Let’s see the image.</p> <!> <div class="flex justify-center"><img src="https://huggingface.co/datasets/huggingface/documentation-images/resolve/main/bee.jpg" alt="Example Image"/></div> <p>Let’s segment everything. <code>points-per-batch</code> enables parallel inference of points in segment everything mode. This enables faster inference, but consumes more memory. Moreover, SAM only enables batching over points and not the images. <code>pred_iou_thresh</code> is the IoU confidence threshold where only the masks above that certain threshold are returned.</p> <!> <p>The <code>masks</code> looks like the following:</p> <!> <p>We can visualize them like this:</p> <!> <p>Below is the original image in grayscale with colorful maps overlaid. Very impressive.</p> <div class="flex justify-center"><img src="https://huggingface.co/datasets/huggingface/documentation-images/resolve/main/bee_segmented.png" alt="Visualized"/></div> <!> <!> <p>You can also use the model without the pipeline. To do so, initialize the model and
the processor.</p> <!> <p>To do point prompting, pass the input point to the processor, then take the processor output
and pass it to the model for inference. To post-process the model output, pass the outputs along with <code>original_sizes</code> and <code>reshaped_input_sizes</code> from the processor output. These are needed because the processor resizes the image, and the output needs to be extrapolated.</p> <!> <p>We can visualize the three masks in the <code>masks</code> output.</p> <!> <div class="flex justify-center"><img src="https://huggingface.co/datasets/huggingface/documentation-images/resolve/main/transformers/tasks/masks.png" alt="Visualized"/></div> <!> <p>You can also do box prompting in a similar fashion to point prompting. You can simply pass the input box in the format of a list <code>[x_min, y_min, x_max, y_max]</code> format along with the image to the <code>processor</code>. Take the processor output and directly pass it
to the model, then post-process the output again.</p> <!> <p>You can visualize the bounding box around the bee as shown below.</p> <!> <div class="flex justify-center"><img src="https://huggingface.co/datasets/huggingface/documentation-images/resolve/main/transformers/tasks/bbox.png" alt="Visualized Bbox"/></div> <p>You can see the inference output below.</p> <!> <div class="flex justify-center"><img src="https://huggingface.co/datasets/huggingface/documentation-images/resolve/main/transformers/tasks/box_inference.png" alt="Visualized Inference"/></div> <!> <p>We will fine-tune SAM2.1 on small part of MicroMat dataset for image matting. We need to install the <a href="https://github.com/Project-MONAI/MONAI" rel="nofollow">monai</a> library to use DICE loss, and <a href="https://huggingface.co/docs/trackio/index" rel="nofollow">trackio</a> for logging the masks during training.</p> <!> <p>We need image, mask and prompt columns. We split for train and test.</p> <!> <p>Let’s take a look at a sample.</p> <!> <!> <p>Prompts are string of dictionaries, so you can get the bounding boxes as shown below.</p> <!> <p>Visualize an example image, prompt and mask.</p> <!> <p>Now we can define our dataset for loading the data. SAMDataset wraps our dataset and formats each sample the way the SAM processor expects. So instead of raw images and masks, you get processed images, bounding boxes, and ground-truth masks ready for training.</p> <p>By default, processor resizes images, so on top of images and masks, it also returns original sizes. We also need to binarize the mask as it has values [0, 255].</p> <!> <p>We can initialize the processor and the dataset with it.</p> <!> <p>Let’s take a look at what the data loader yields.</p> <!> <p>We will now load the model and freeze the vision and the prompt encoder to only train the mask decoder.</p> <!> <p>Let’s see how the model performs before training.</p> <!> <p><img src="https://huggingface.co/datasets/huggingface/documentation-images/resolve/main/transformers/tasks/sam2_before_training.png" alt="SAM2 result after training"/></p> <p>We need to log our predictions to trackio so we can monitor the model improvement in the middle of the training.</p> <!> <p>We can now write our training loop and train!</p> <p>Notice how we log our loss and evaluation masks with trackio.</p> <!> <p>Let’s put the trained model to test.</p> <!> <p>Great improvement after only training for 20 epochs on a small dataset!</p> <p><img src="https://huggingface.co/datasets/huggingface/documentation-images/resolve/main/transformers/tasks/sam2_after_training.png" alt="SAM2 result after training"/></p> <!> <p></p>`,1);function ts(x,F){D(F,!1),L(()=>{new URLSearchParams(window.location.search).get("fw")}),_();var n=ls();V("xtntrl",R=>{var v=as();K(v,"content",ss),E(R,v)});var e=s(P(n),2);H(e,{containerStyle:"float: inline-end; margin-inline-start: 10px; display: inline-flex; position: relative; z-index: 10;"});var p=s(e,2);l(p,{title:"Mask generation",local:"mask-generation",headingTag:"h1"});var t=s(p,20);a(t,{code:"cGlwJTIwaW5zdGFsbCUyMC1xJTIwdHJhbnNmb3JtZXJz",highlighted:"pip install -q transformers",lang:"bash",wrap:!1});var o=s(t,2);l(o,{title:"Mask Generation Pipeline",local:"mask-generation-pipeline",headingTag:"h2"});var M=s(o,4);a(M,{code:"ZnJvbSUyMHRyYW5zZm9ybWVycyUyMGltcG9ydCUyMHBpcGVsaW5lJTBBJTBBY2hlY2twb2ludCUyMCUzRCUyMCUyMmZhY2Vib29rJTJGc2FtMi1oaWVyYS1iYXNlLXBsdXMlMjIlMEFtYXNrX2dlbmVyYXRvciUyMCUzRCUyMHBpcGVsaW5lKG1vZGVsJTNEY2hlY2twb2ludCUyQyUyMHRhc2slM0QlMjJtYXNrLWdlbmVyYXRpb24lMjIp",highlighted:`<span class="hljs-meta">&gt;&gt;&gt; </span><span class="hljs-keyword">from</span> transformers <span class="hljs-keyword">import</span> pipeline

<span class="hljs-meta">&gt;&gt;&gt; </span>checkpoint = <span class="hljs-string">&quot;facebook/sam2-hiera-base-plus&quot;</span>
<span class="hljs-meta">&gt;&gt;&gt; </span>mask_generator = pipeline(model=checkpoint, task=<span class="hljs-string">&quot;mask-generation&quot;</span>)`,lang:"python",wrap:!1});var c=s(M,4);a(c,{code:"ZnJvbSUyMFBJTCUyMGltcG9ydCUyMEltYWdlJTBBaW1wb3J0JTIwcmVxdWVzdHMlMEElMEFpbWdfdXJsJTIwJTNEJTIwJTIyaHR0cHMlM0ElMkYlMkZodWdnaW5nZmFjZS5jbyUyRmRhdGFzZXRzJTJGaHVnZ2luZ2ZhY2UlMkZkb2N1bWVudGF0aW9uLWltYWdlcyUyRnJlc29sdmUlMkZtYWluJTJGYmVlLmpwZyUyMiUwQWltYWdlJTIwJTNEJTIwSW1hZ2Uub3BlbihyZXF1ZXN0cy5nZXQoaW1nX3VybCUyQyUyMHN0cmVhbSUzRFRydWUpLnJhdykuY29udmVydCglMjJSR0IlMjIp",highlighted:`<span class="hljs-keyword">from</span> PIL <span class="hljs-keyword">import</span> Image
<span class="hljs-keyword">import</span> requests

img_url = <span class="hljs-string">&quot;https://huggingface.co/datasets/huggingface/documentation-images/resolve/main/bee.jpg&quot;</span>
image = Image.<span class="hljs-built_in">open</span>(requests.get(img_url, stream=<span class="hljs-literal">True</span>).raw).convert(<span class="hljs-string">&quot;RGB&quot;</span>)`,lang:"python",wrap:!1});var i=s(c,6);a(i,{code:"bWFza3MlMjAlM0QlMjBtYXNrX2dlbmVyYXRvcihpbWFnZSUyQyUyMHBvaW50c19wZXJfYmF0Y2glM0QxMjglMkMlMjBwcmVkX2lvdV90aHJlc2glM0QwLjg4KQ==",highlighted:'masks = mask_generator(image, points_per_batch=<span class="hljs-number">128</span>, pred_iou_thresh=<span class="hljs-number">0.88</span>)',lang:"python",wrap:!1});var y=s(i,4);a(y,{code:"JTdCJ21hc2tzJyUzQSUyMCU1QnRlbnNvciglNUIlNUJGYWxzZSUyQyUyMEZhbHNlJTJDJTIwRmFsc2UlMkMlMjAlMjAuLi4lMkMlMjAlMjBUcnVlJTJDJTIwJTIwVHJ1ZSUyQyUyMCUyMFRydWUlNUQlMkMlMEElMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlNUJGYWxzZSUyQyUyMEZhbHNlJTJDJTIwRmFsc2UlMkMlMjAlMjAuLi4lMkMlMjAlMjBUcnVlJTJDJTIwJTIwVHJ1ZSUyQyUyMCUyMFRydWUlNUQlMkMlMEElMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlNUJGYWxzZSUyQyUyMEZhbHNlJTJDJTIwRmFsc2UlMkMlMjAlMjAuLi4lMkMlMjAlMjBUcnVlJTJDJTIwJTIwVHJ1ZSUyQyUyMCUyMFRydWUlNUQlMkMlMEElMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAuLi4lMkMlMEElMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlNUJGYWxzZSUyQyUyMEZhbHNlJTJDJTIwRmFsc2UlMkMlMjAlMjAuLi4lMkMlMjBGYWxzZSUyQyUyMEZhbHNlJTJDJTIwRmFsc2UlNUQlMkMlMjAuLiUyMCUwQSUyMCdzY29yZXMnJTNBJTIwdGVuc29yKCU1QjAuOTg3NCUyQyUyMDAuOTc5MyUyQyUyMDAuOTc4MCUyQyUyMDAuOTc3NiUyQyUyMC4uLiUyMDAuOTAxNiU1RCklN0Q=",highlighted:`{<span class="hljs-string">&#x27;masks&#x27;</span>: [tensor([[False, False, False,  ...,  True,  True,  True],
          [False, False, False,  ...,  True,  True,  True],
          [False, False, False,  ...,  True,  True,  True],
          ...,
          [False, False, False,  ..., False, False, False], .. 
 <span class="hljs-string">&#x27;scores&#x27;</span>: tensor([0.9874, 0.9793, 0.9780, 0.9776, ... 0.9016])}`,lang:"bash",wrap:!1});var r=s(y,4);a(r,{code:"aW1wb3J0JTIwbWF0cGxvdGxpYi5weXBsb3QlMjBhcyUyMHBsdCUwQSUwQXBsdC5pbXNob3coaW1hZ2UlMkMlMjBjbWFwJTNEJ2dyYXknKSUwQSUwQWZvciUyMGklMkMlMjBtYXNrJTIwaW4lMjBlbnVtZXJhdGUobWFza3MlNUIlMjJtYXNrcyUyMiU1RCklM0ElMEElMjAlMjAlMjAlMjBwbHQuaW1zaG93KG1hc2slMkMlMjBjbWFwJTNEJ3ZpcmlkaXMnJTJDJTIwYWxwaGElM0QwLjElMkMlMjB2bWluJTNEMCUyQyUyMHZtYXglM0QxKSUwQSUwQXBsdC5heGlzKCdvZmYnKSUwQXBsdC5zaG93KCk=",highlighted:`<span class="hljs-keyword">import</span> matplotlib.pyplot <span class="hljs-keyword">as</span> plt

plt.imshow(image, cmap=<span class="hljs-string">&#x27;gray&#x27;</span>)

<span class="hljs-keyword">for</span> i, mask <span class="hljs-keyword">in</span> <span class="hljs-built_in">enumerate</span>(masks[<span class="hljs-string">&quot;masks&quot;</span>]):
    plt.imshow(mask, cmap=<span class="hljs-string">&#x27;viridis&#x27;</span>, alpha=<span class="hljs-number">0.1</span>, vmin=<span class="hljs-number">0</span>, vmax=<span class="hljs-number">1</span>)

plt.axis(<span class="hljs-string">&#x27;off&#x27;</span>)
plt.show()`,lang:"python",wrap:!1});var J=s(r,6);l(J,{title:"Model Inference",local:"model-inference",headingTag:"h2"});var h=s(J,2);l(h,{title:"Point Prompting",local:"point-prompting",headingTag:"h3"});var U=s(h,4);a(U,{code:"ZnJvbSUyMHRyYW5zZm9ybWVycyUyMGltcG9ydCUyMFNhbU1vZGVsJTJDJTIwU2FtUHJvY2Vzc29yJTBBZnJvbSUyMGFjY2VsZXJhdGUlMjBpbXBvcnQlMjBBY2NlbGVyYXRvciUwQWltcG9ydCUyMHRvcmNoJTBBZGV2aWNlJTIwJTNEJTIwQWNjZWxlcmF0b3IoKS5kZXZpY2UlMEFtb2RlbCUyMCUzRCUyMFNhbU1vZGVsLmZyb21fcHJldHJhaW5lZCglMjJmYWNlYm9vayUyRnNhbS12aXQtYmFzZSUyMikudG8oZGV2aWNlKSUwQXByb2Nlc3NvciUyMCUzRCUyMFNhbVByb2Nlc3Nvci5mcm9tX3ByZXRyYWluZWQoJTIyZmFjZWJvb2slMkZzYW0tdml0LWJhc2UlMjIp",highlighted:`<span class="hljs-keyword">from</span> transformers <span class="hljs-keyword">import</span> SamModel, SamProcessor
<span class="hljs-keyword">from</span> accelerate <span class="hljs-keyword">import</span> Accelerator
<span class="hljs-keyword">import</span> torch
device = Accelerator().device
model = SamModel.from_pretrained(<span class="hljs-string">&quot;facebook/sam-vit-base&quot;</span>).to(device)
processor = SamProcessor.from_pretrained(<span class="hljs-string">&quot;facebook/sam-vit-base&quot;</span>)`,lang:"python",wrap:!1});var m=s(U,4);a(m,{code:"aW5wdXRfcG9pbnRzJTIwJTNEJTIwJTVCJTVCJTVCMjU5MiUyQyUyMDE3MjglNUQlNUQlNUQlMjAlMjMlMjBwb2ludCUyMGxvY2F0aW9uJTIwb2YlMjB0aGUlMjBiZWUlMEElMEFpbnB1dHMlMjAlM0QlMjBwcm9jZXNzb3IoaW1hZ2UlMkMlMjBpbnB1dF9wb2ludHMlM0RpbnB1dF9wb2ludHMlMkMlMjByZXR1cm5fdGVuc29ycyUzRCUyMnB0JTIyKS50byhkZXZpY2UpJTBBd2l0aCUyMHRvcmNoLm5vX2dyYWQoKSUzQSUwQSUyMCUyMCUyMCUyMG91dHB1dHMlMjAlM0QlMjBtb2RlbCgqKmlucHV0cyklMEFtYXNrcyUyMCUzRCUyMHByb2Nlc3Nvci5pbWFnZV9wcm9jZXNzb3IucG9zdF9wcm9jZXNzX21hc2tzKCUwQSUyMCUyMCUyMCUyMG91dHB1dHMucHJlZF9tYXNrcy5jcHUoKSUyQyUyMGlucHV0cyU1QiUyMm9yaWdpbmFsX3NpemVzJTIyJTVELmNwdSgpJTJDJTIwaW5wdXRzJTVCJTIycmVzaGFwZWRfaW5wdXRfc2l6ZXMlMjIlNUQuY3B1KCklMEEp",highlighted:`input_points = [[[<span class="hljs-number">2592</span>, <span class="hljs-number">1728</span>]]] <span class="hljs-comment"># point location of the bee</span>

inputs = processor(image, input_points=input_points, return_tensors=<span class="hljs-string">&quot;pt&quot;</span>).to(device)
<span class="hljs-keyword">with</span> torch.no_grad():
    outputs = model(**inputs)
masks = processor.image_processor.post_process_masks(
    outputs.pred_masks.cpu(), inputs[<span class="hljs-string">&quot;original_sizes&quot;</span>].cpu(), inputs[<span class="hljs-string">&quot;reshaped_input_sizes&quot;</span>].cpu()
)`,lang:"python",wrap:!1});var d=s(m,4);a(d,{code:"aW1wb3J0JTIwbWF0cGxvdGxpYi5weXBsb3QlMjBhcyUyMHBsdCUwQWltcG9ydCUyMG51bXB5JTIwYXMlMjBucCUwQSUwQWZpZyUyQyUyMGF4ZXMlMjAlM0QlMjBwbHQuc3VicGxvdHMoMSUyQyUyMDQlMkMlMjBmaWdzaXplJTNEKDE1JTJDJTIwNSkpJTBBJTBBYXhlcyU1QjAlNUQuaW1zaG93KGltYWdlKSUwQWF4ZXMlNUIwJTVELnNldF90aXRsZSgnT3JpZ2luYWwlMjBJbWFnZScpJTBBbWFza19saXN0JTIwJTNEJTIwJTVCbWFza3MlNUIwJTVEJTVCMCU1RCU1QjAlNUQubnVtcHkoKSUyQyUyMG1hc2tzJTVCMCU1RCU1QjAlNUQlNUIxJTVELm51bXB5KCklMkMlMjBtYXNrcyU1QjAlNUQlNUIwJTVEJTVCMiU1RC5udW1weSgpJTVEJTBBJTBBZm9yJTIwaSUyQyUyMG1hc2slMjBpbiUyMGVudW1lcmF0ZShtYXNrX2xpc3QlMkMlMjBzdGFydCUzRDEpJTNBJTBBJTIwJTIwJTIwJTIwb3ZlcmxheWVkX2ltYWdlJTIwJTNEJTIwbnAuYXJyYXkoaW1hZ2UpLmNvcHkoKSUwQSUwQSUyMCUyMCUyMCUyMG92ZXJsYXllZF9pbWFnZSU1QiUzQSUyQyUzQSUyQzAlNUQlMjAlM0QlMjBucC53aGVyZShtYXNrJTIwJTNEJTNEJTIwMSUyQyUyMDI1NSUyQyUyMG92ZXJsYXllZF9pbWFnZSU1QiUzQSUyQyUzQSUyQzAlNUQpJTBBJTIwJTIwJTIwJTIwb3ZlcmxheWVkX2ltYWdlJTVCJTNBJTJDJTNBJTJDMSU1RCUyMCUzRCUyMG5wLndoZXJlKG1hc2slMjAlM0QlM0QlMjAxJTJDJTIwMCUyQyUyMG92ZXJsYXllZF9pbWFnZSU1QiUzQSUyQyUzQSUyQzElNUQpJTBBJTIwJTIwJTIwJTIwb3ZlcmxheWVkX2ltYWdlJTVCJTNBJTJDJTNBJTJDMiU1RCUyMCUzRCUyMG5wLndoZXJlKG1hc2slMjAlM0QlM0QlMjAxJTJDJTIwMCUyQyUyMG92ZXJsYXllZF9pbWFnZSU1QiUzQSUyQyUzQSUyQzIlNUQpJTBBJTIwJTIwJTIwJTIwJTBBJTIwJTIwJTIwJTIwYXhlcyU1QmklNUQuaW1zaG93KG92ZXJsYXllZF9pbWFnZSklMEElMjAlMjAlMjAlMjBheGVzJTVCaSU1RC5zZXRfdGl0bGUoZidNYXNrJTIwJTdCaSU3RCcpJTBBZm9yJTIwYXglMjBpbiUyMGF4ZXMlM0ElMEElMjAlMjAlMjAlMjBheC5heGlzKCdvZmYnKSUwQSUwQXBsdC5zaG93KCk=",highlighted:`<span class="hljs-keyword">import</span> matplotlib.pyplot <span class="hljs-keyword">as</span> plt
<span class="hljs-keyword">import</span> numpy <span class="hljs-keyword">as</span> np

fig, axes = plt.subplots(<span class="hljs-number">1</span>, <span class="hljs-number">4</span>, figsize=(<span class="hljs-number">15</span>, <span class="hljs-number">5</span>))

axes[<span class="hljs-number">0</span>].imshow(image)
axes[<span class="hljs-number">0</span>].set_title(<span class="hljs-string">&#x27;Original Image&#x27;</span>)
mask_list = [masks[<span class="hljs-number">0</span>][<span class="hljs-number">0</span>][<span class="hljs-number">0</span>].numpy(), masks[<span class="hljs-number">0</span>][<span class="hljs-number">0</span>][<span class="hljs-number">1</span>].numpy(), masks[<span class="hljs-number">0</span>][<span class="hljs-number">0</span>][<span class="hljs-number">2</span>].numpy()]

<span class="hljs-keyword">for</span> i, mask <span class="hljs-keyword">in</span> <span class="hljs-built_in">enumerate</span>(mask_list, start=<span class="hljs-number">1</span>):
    overlayed_image = np.array(image).copy()

    overlayed_image[:,:,<span class="hljs-number">0</span>] = np.where(mask == <span class="hljs-number">1</span>, <span class="hljs-number">255</span>, overlayed_image[:,:,<span class="hljs-number">0</span>])
    overlayed_image[:,:,<span class="hljs-number">1</span>] = np.where(mask == <span class="hljs-number">1</span>, <span class="hljs-number">0</span>, overlayed_image[:,:,<span class="hljs-number">1</span>])
    overlayed_image[:,:,<span class="hljs-number">2</span>] = np.where(mask == <span class="hljs-number">1</span>, <span class="hljs-number">0</span>, overlayed_image[:,:,<span class="hljs-number">2</span>])
    
    axes[i].imshow(overlayed_image)
    axes[i].set_title(<span class="hljs-string">f&#x27;Mask <span class="hljs-subst">{i}</span>&#x27;</span>)
<span class="hljs-keyword">for</span> ax <span class="hljs-keyword">in</span> axes:
    ax.axis(<span class="hljs-string">&#x27;off&#x27;</span>)

plt.show()`,lang:"python",wrap:!1});var j=s(d,4);l(j,{title:"Box Prompting",local:"box-prompting",headingTag:"h3"});var w=s(j,4);a(w,{code:"JTIzJTIwYm91bmRpbmclMjBib3glMjBhcm91bmQlMjB0aGUlMjBiZWUlMEFib3glMjAlM0QlMjAlNUIyMzUwJTJDJTIwMTYwMCUyQyUyMDI4NTAlMkMlMjAyMTAwJTVEJTBBJTBBaW5wdXRzJTIwJTNEJTIwcHJvY2Vzc29yKCUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMGltYWdlJTJDJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwaW5wdXRfYm94ZXMlM0QlNUIlNUIlNUJib3glNUQlNUQlNUQlMkMlMEElMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjByZXR1cm5fdGVuc29ycyUzRCUyMnB0JTIyJTBBJTIwJTIwJTIwJTIwKS50byhtb2RlbC5kZXZpY2UpJTBBJTBBd2l0aCUyMHRvcmNoLm5vX2dyYWQoKSUzQSUwQSUyMCUyMCUyMCUyMG91dHB1dHMlMjAlM0QlMjBtb2RlbCgqKmlucHV0cyklMEElMEFtYXNrJTIwJTNEJTIwcHJvY2Vzc29yLmltYWdlX3Byb2Nlc3Nvci5wb3N0X3Byb2Nlc3NfbWFza3MoJTBBJTIwJTIwJTIwJTIwb3V0cHV0cy5wcmVkX21hc2tzLmNwdSgpJTJDJTBBJTIwJTIwJTIwJTIwaW5wdXRzJTVCJTIyb3JpZ2luYWxfc2l6ZXMlMjIlNUQuY3B1KCklMkMlMEElMjAlMjAlMjAlMjBpbnB1dHMlNUIlMjJyZXNoYXBlZF9pbnB1dF9zaXplcyUyMiU1RC5jcHUoKSUyQyUwQSklNUIwJTVEJTVCMCU1RCU1QjAlNUQubnVtcHkoKQ==",highlighted:`<span class="hljs-comment"># bounding box around the bee</span>
box = [<span class="hljs-number">2350</span>, <span class="hljs-number">1600</span>, <span class="hljs-number">2850</span>, <span class="hljs-number">2100</span>]

inputs = processor(
        image,
        input_boxes=[[[box]]],
        return_tensors=<span class="hljs-string">&quot;pt&quot;</span>
    ).to(model.device)

<span class="hljs-keyword">with</span> torch.no_grad():
    outputs = model(**inputs)

mask = processor.image_processor.post_process_masks(
    outputs.pred_masks.cpu(),
    inputs[<span class="hljs-string">&quot;original_sizes&quot;</span>].cpu(),
    inputs[<span class="hljs-string">&quot;reshaped_input_sizes&quot;</span>].cpu(),
)[<span class="hljs-number">0</span>][<span class="hljs-number">0</span>][<span class="hljs-number">0</span>].numpy()`,lang:"python",wrap:!1});var T=s(w,4);a(T,{code:"aW1wb3J0JTIwbWF0cGxvdGxpYi5wYXRjaGVzJTIwYXMlMjBwYXRjaGVzJTBBJTBBZmlnJTJDJTIwYXglMjAlM0QlMjBwbHQuc3VicGxvdHMoKSUwQWF4Lmltc2hvdyhpbWFnZSklMEElMEFyZWN0YW5nbGUlMjAlM0QlMjBwYXRjaGVzLlJlY3RhbmdsZSgoMjM1MCUyQyUyMDE2MDApJTJDJTIwNTAwJTJDJTIwNTAwJTJDJTIwbGluZXdpZHRoJTNEMiUyQyUyMGVkZ2Vjb2xvciUzRCdyJyUyQyUyMGZhY2Vjb2xvciUzRCdub25lJyklMEFheC5hZGRfcGF0Y2gocmVjdGFuZ2xlKSUwQWF4LmF4aXMoJTIyb2ZmJTIyKSUwQXBsdC5zaG93KCk=",highlighted:`<span class="hljs-keyword">import</span> matplotlib.patches <span class="hljs-keyword">as</span> patches

fig, ax = plt.subplots()
ax.imshow(image)

rectangle = patches.Rectangle((<span class="hljs-number">2350</span>, <span class="hljs-number">1600</span>), <span class="hljs-number">500</span>, <span class="hljs-number">500</span>, linewidth=<span class="hljs-number">2</span>, edgecolor=<span class="hljs-string">&#x27;r&#x27;</span>, facecolor=<span class="hljs-string">&#x27;none&#x27;</span>)
ax.add_patch(rectangle)
ax.axis(<span class="hljs-string">&quot;off&quot;</span>)
plt.show()`,lang:"python",wrap:!1});var u=s(T,6);a(u,{code:"ZmlnJTJDJTIwYXglMjAlM0QlMjBwbHQuc3VicGxvdHMoKSUwQWF4Lmltc2hvdyhpbWFnZSklMEFheC5pbXNob3cobWFzayUyQyUyMGNtYXAlM0QndmlyaWRpcyclMkMlMjBhbHBoYSUzRDAuNCklMEElMEFheC5heGlzKCUyMm9mZiUyMiklMEFwbHQuc2hvdygp",highlighted:`fig, ax = plt.subplots()
ax.imshow(image)
ax.imshow(mask, cmap=<span class="hljs-string">&#x27;viridis&#x27;</span>, alpha=<span class="hljs-number">0.4</span>)

ax.axis(<span class="hljs-string">&quot;off&quot;</span>)
plt.show()`,lang:"python",wrap:!1});var b=s(u,4);l(b,{title:"Fine-tuning for Mask Generation",local:"fine-tuning-for-mask-generation",headingTag:"h2"});var g=s(b,4);a(g,{code:"cGlwJTIwaW5zdGFsbCUyMC1xJTIwZGF0YXNldHMlMjBtb25haSUyMHRyYWNraW8lMEElNjAlNjAlNjAlQzIlQTAlMEFXZSUyMGNhbiUyMG5vdyUyMGxvYWQlMjBvdXIlMjBkYXRhc2V0JTIwYW5kJTIwdGFrZSUyMGElMjBsb29rLiUwQSUwQSU2MCU2MCU2MHB5dGhvbiUwQWZyb20lMjBkYXRhc2V0cyUyMGltcG9ydCUyMGxvYWRfZGF0YXNldCUwQSUwQWRhdGFzZXQlMjAlM0QlMjBsb2FkX2RhdGFzZXQoJTIybWVydmUlMkZNaWNyb01hdC1taW5pJTIyJTJDJTIwc3BsaXQlM0QlMjJ0cmFpbiUyMiklMEFkYXRhc2V0JTBBJTIzJTIwRGF0YXNldCglN0IlMEElMjMlMjAlMjAlMjAlMjBmZWF0dXJlcyUzQSUyMCU1QidpbWFnZSclMkMlMjAnbWFzayclMkMlMjAncHJvbXB0JyUyQyUyMCdpbWFnZV9pZCclMkMlMjAnb2JqZWN0X2lkJyUyQyUyMCdzYW1wbGVfaWR4JyUyQyUyMCdncmFudWxhcml0eSclMkMlMjAlMEElMjMlMjAnaW1hZ2VfcGF0aCclMkMlMjAnbWFza19wYXRoJyUyQyUyMCdwcm9tcHRfcGF0aCclNUQlMkMlMjAlMjBudW1fcm93cyUzQSUyMDk0JTBBJTIzJTdEKQ==",highlighted:`pip install -q datasets monai trackio
\`\`\` 
We can now load our dataset and take a look.

\`\`\`python
from datasets import load_dataset

dataset = load_dataset(<span class="hljs-string">&quot;merve/MicroMat-mini&quot;</span>, <span class="hljs-built_in">split</span>=<span class="hljs-string">&quot;train&quot;</span>)
dataset
<span class="hljs-comment"># Dataset({</span>
<span class="hljs-comment">#    features: [&#x27;image&#x27;, &#x27;mask&#x27;, &#x27;prompt&#x27;, &#x27;image_id&#x27;, &#x27;object_id&#x27;, &#x27;sample_idx&#x27;, &#x27;granularity&#x27;, </span>
<span class="hljs-comment"># &#x27;image_path&#x27;, &#x27;mask_path&#x27;, &#x27;prompt_path&#x27;],  num_rows: 94</span>
<span class="hljs-comment">#})</span>`,lang:"bash",wrap:!1});var I=s(g,4);a(I,{code:"ZGF0YXNldCUyMCUzRCUyMGRhdGFzZXQudHJhaW5fdGVzdF9zcGxpdCh0ZXN0X3NpemUlM0QwLjEpJTBBdHJhaW5fZHMlMjAlM0QlMjBkYXRhc2V0JTVCJTIydHJhaW4lMjIlNUQlMEF2YWxfZHMlMjAlM0QlMjBkYXRhc2V0JTVCJTIydGVzdCUyMiU1RA==",highlighted:`dataset = dataset.train_test_split(test_size=<span class="hljs-number">0.1</span>)
train_ds = dataset[<span class="hljs-string">&quot;train&quot;</span>]
val_ds = dataset[<span class="hljs-string">&quot;test&quot;</span>]`,lang:"python",wrap:!1});var C=s(I,4);a(C,{code:"dHJhaW5fZHMlNUIwJTVE",highlighted:'train_ds[<span class="hljs-number">0</span>]',lang:"python",wrap:!1});var B=s(C,2);a(B,{code:"JTIwJTdCJ2ltYWdlJyUzQSUyMCUzQ1BJTC5QbmdJbWFnZVBsdWdpbi5QbmdJbWFnZUZpbGUlMjBpbWFnZSUyMG1vZGUlM0RSR0IlMjBzaXplJTNEMjA0MHgxMzU2JTNFJTJDJTBBJTIwJ21hc2snJTNBJTIwJTNDUElMLlBuZ0ltYWdlUGx1Z2luLlBuZ0ltYWdlRmlsZSUyMGltYWdlJTIwbW9kZSUzREwlMjBzaXplJTNEMjA0MHgxMzU2JTNFJTJDJTBBJTIwJ3Byb21wdCclM0ElMjAnJTdCJTIycG9pbnQlMjIlM0ElMjAlNUIlNUIxMzclMkMlMjAxMTY1JTJDJTIwMSU1RCUyQyUyMCU1Qjc3JTJDJTIwMTI3MyUyQyUyMDAlNUQlMkMlMjAlNUI1OCUyQyUyMDEzNTElMkMlMjAwJTVEJTVEJTJDJTIwJTIyYmJveCUyMiUzQSUyMCU1QjAlMkMlMjA3MDElMkMlMjAyNTElMkMlMjAxMzU2JTVEJTdEJyUyQyUwQSUyMCdpbWFnZV9pZCclM0ElMjAnMDAzNCclMkMlMEElMjAnb2JqZWN0X2lkJyUzQSUyMCczNCclMkMlMEElMjAnc2FtcGxlX2lkeCclM0ElMjAxJTJDJTBBJTIwJ2dyYW51bGFyaXR5JyUzQSUyMCdmaW5lJyUyQyUwQSUyMCdpbWFnZV9wYXRoJyUzQSUyMCclMkZjb250ZW50JTJGTWljcm9NYXQtbWluaSUyRmltZyUyRjAwMzQucG5nJyUyQyUwQSUyMCdtYXNrX3BhdGgnJTNBJTIwJyUyRmNvbnRlbnQlMkZNaWNyb01hdC1taW5pJTJGbWFzayUyRjAwMzRfMzQucG5nJyUyQyUwQSUyMCdwcm9tcHRfcGF0aCclM0ElMjAnJTJGY29udGVudCUyRk1pY3JvTWF0LW1pbmklMkZwcm9tcHQlMkYwMDM0XzM0Lmpzb24nJTdE",highlighted:` <span class="hljs-punctuation">{</span>&#x27;image&#x27;<span class="hljs-punctuation">:</span> &lt;PIL.PngImagePlugin.PngImageFile image mode=RGB size=<span class="hljs-number">2040</span>x1356&gt;<span class="hljs-punctuation">,</span>
 &#x27;mask&#x27;<span class="hljs-punctuation">:</span> &lt;PIL.PngImagePlugin.PngImageFile image mode=L size=<span class="hljs-number">2040</span>x1356&gt;<span class="hljs-punctuation">,</span>
 &#x27;prompt&#x27;<span class="hljs-punctuation">:</span> &#x27;<span class="hljs-punctuation">{</span><span class="hljs-attr">&quot;point&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span><span class="hljs-punctuation">[</span><span class="hljs-number">137</span><span class="hljs-punctuation">,</span> <span class="hljs-number">1165</span><span class="hljs-punctuation">,</span> <span class="hljs-number">1</span><span class="hljs-punctuation">]</span><span class="hljs-punctuation">,</span> <span class="hljs-punctuation">[</span><span class="hljs-number">77</span><span class="hljs-punctuation">,</span> <span class="hljs-number">1273</span><span class="hljs-punctuation">,</span> <span class="hljs-number">0</span><span class="hljs-punctuation">]</span><span class="hljs-punctuation">,</span> <span class="hljs-punctuation">[</span><span class="hljs-number">58</span><span class="hljs-punctuation">,</span> <span class="hljs-number">1351</span><span class="hljs-punctuation">,</span> <span class="hljs-number">0</span><span class="hljs-punctuation">]</span><span class="hljs-punctuation">]</span><span class="hljs-punctuation">,</span> <span class="hljs-attr">&quot;bbox&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span><span class="hljs-number">0</span><span class="hljs-punctuation">,</span> <span class="hljs-number">701</span><span class="hljs-punctuation">,</span> <span class="hljs-number">251</span><span class="hljs-punctuation">,</span> <span class="hljs-number">1356</span><span class="hljs-punctuation">]</span><span class="hljs-punctuation">}</span>&#x27;<span class="hljs-punctuation">,</span>
 &#x27;image_id&#x27;<span class="hljs-punctuation">:</span> &#x27;<span class="hljs-number">0034</span>&#x27;<span class="hljs-punctuation">,</span>
 &#x27;object_id&#x27;<span class="hljs-punctuation">:</span> &#x27;<span class="hljs-number">34</span>&#x27;<span class="hljs-punctuation">,</span>
 &#x27;sample_idx&#x27;<span class="hljs-punctuation">:</span> <span class="hljs-number">1</span><span class="hljs-punctuation">,</span>
 &#x27;granularity&#x27;<span class="hljs-punctuation">:</span> &#x27;fine&#x27;<span class="hljs-punctuation">,</span>
 &#x27;image_path&#x27;<span class="hljs-punctuation">:</span> &#x27;/content/MicroMat-mini/img/<span class="hljs-number">0034.</span>png&#x27;<span class="hljs-punctuation">,</span>
 &#x27;mask_path&#x27;<span class="hljs-punctuation">:</span> &#x27;/content/MicroMat-mini/mask/<span class="hljs-number">0034</span>_34.png&#x27;<span class="hljs-punctuation">,</span>
 &#x27;prompt_path&#x27;<span class="hljs-punctuation">:</span> &#x27;/content/MicroMat-mini/prompt/<span class="hljs-number">0034</span>_34.json&#x27;<span class="hljs-punctuation">}</span>`,lang:"json",wrap:!1});var k=s(B,4);a(k,{code:"aW1wb3J0JTIwanNvbiUwQSUwQWpzb24ubG9hZHModHJhaW5fZHMlNUIlMjJwcm9tcHQlMjIlNUQlNUIwJTVEKSU1QiUyMmJib3glMjIlNUQlMEElMjMlMjAlNUIwJTJDJTIwNzAxJTJDJTIwMjUxJTJDJTIwMTM1NiU1RA==",highlighted:`<span class="hljs-keyword">import</span> json

json.loads(train_ds[<span class="hljs-string">&quot;prompt&quot;</span>][<span class="hljs-number">0</span>])[<span class="hljs-string">&quot;bbox&quot;</span>]
<span class="hljs-comment"># [0, 701, 251, 1356]</span>`,lang:"python",wrap:!1});var Z=s(k,4);a(Z,{code:"aW1wb3J0JTIwbWF0cGxvdGxpYi5weXBsb3QlMjBhcyUyMHBsdCUwQWltcG9ydCUyMG51bXB5JTIwYXMlMjBucCUwQSUwQWRlZiUyMHNob3dfbWFzayhtYXNrJTJDJTIwYXgpJTNBJTBBJTIwJTIwJTIwJTIwY29sb3IlMjAlM0QlMjBucC5hcnJheSglNUIwLjEyJTJDJTIwMC41NiUyQyUyMDEuMCUyQyUyMDAuNiU1RCklMEElMjAlMjAlMjAlMjBtYXNrJTIwJTNEJTIwbnAuYXJyYXkobWFzayklMEElMjAlMjAlMjAlMjBoJTJDJTIwdyUyMCUzRCUyMG1hc2suc2hhcGUlMEElMjAlMjAlMjAlMjBtYXNrX2ltYWdlJTIwJTNEJTIwbWFzay5yZXNoYXBlKGglMkMlMjB3JTJDJTIwMSklMjAqJTIwY29sb3IucmVzaGFwZSgxJTJDJTIwMSUyQyUyMDQpJTBBJTIwJTIwJTIwJTIwYXguaW1zaG93KG1hc2tfaW1hZ2UpJTBBJTIwJTIwJTIwJTIweDAlMkMlMjB5MCUyQyUyMHgxJTJDJTIweTElMjAlM0QlMjBldmFsKHRyYWluX2RzJTVCJTIycHJvbXB0JTIyJTVEJTVCMCU1RCklNUIlMjJiYm94JTIyJTVEJTBBJTIwJTIwJTIwJTIwYXguYWRkX3BhdGNoKCUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMHBsdC5SZWN0YW5nbGUoKHgwJTJDJTIweTApJTJDJTIweDElMjAtJTIweDAlMkMlMjB5MSUyMC0lMjB5MCUyQyUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMGZpbGwlM0RGYWxzZSUyQyUyMGVkZ2Vjb2xvciUzRCUyMmxpbWUlMjIlMkMlMjBsaW5ld2lkdGglM0QyKSklMEElMEFleGFtcGxlJTIwJTNEJTIwdHJhaW5fZHMlNUIwJTVEJTBBaW1hZ2UlMjAlM0QlMjBucC5hcnJheShleGFtcGxlJTVCJTIyaW1hZ2UlMjIlNUQpJTBBZ3JvdW5kX3RydXRoX21hc2slMjAlM0QlMjBucC5hcnJheShleGFtcGxlJTVCJTIybWFzayUyMiU1RCklMEElMEFmaWclMkMlMjBheCUyMCUzRCUyMHBsdC5zdWJwbG90cygpJTBBYXguaW1zaG93KGltYWdlKSUwQXNob3dfbWFzayhncm91bmRfdHJ1dGhfbWFzayUyQyUyMGF4KSUwQWF4LnNldF90aXRsZSglMjJHcm91bmQlMjB0cnV0aCUyMG1hc2slMjIpJTBBYXguc2V0X2F4aXNfb2ZmKCklMEElMEFwbHQuc2hvdygpJTIw",highlighted:`<span class="hljs-keyword">import</span> matplotlib.pyplot <span class="hljs-keyword">as</span> plt
<span class="hljs-keyword">import</span> numpy <span class="hljs-keyword">as</span> np

<span class="hljs-keyword">def</span> <span class="hljs-title function_">show_mask</span>(<span class="hljs-params">mask, ax</span>):
    color = np.array([<span class="hljs-number">0.12</span>, <span class="hljs-number">0.56</span>, <span class="hljs-number">1.0</span>, <span class="hljs-number">0.6</span>])
    mask = np.array(mask)
    h, w = mask.shape
    mask_image = mask.reshape(h, w, <span class="hljs-number">1</span>) * color.reshape(<span class="hljs-number">1</span>, <span class="hljs-number">1</span>, <span class="hljs-number">4</span>)
    ax.imshow(mask_image)
    x0, y0, x1, y1 = <span class="hljs-built_in">eval</span>(train_ds[<span class="hljs-string">&quot;prompt&quot;</span>][<span class="hljs-number">0</span>])[<span class="hljs-string">&quot;bbox&quot;</span>]
    ax.add_patch(
        plt.Rectangle((x0, y0), x1 - x0, y1 - y0,
                      fill=<span class="hljs-literal">False</span>, edgecolor=<span class="hljs-string">&quot;lime&quot;</span>, linewidth=<span class="hljs-number">2</span>))

example = train_ds[<span class="hljs-number">0</span>]
image = np.array(example[<span class="hljs-string">&quot;image&quot;</span>])
ground_truth_mask = np.array(example[<span class="hljs-string">&quot;mask&quot;</span>])

fig, ax = plt.subplots()
ax.imshow(image)
show_mask(ground_truth_mask, ax)
ax.set_title(<span class="hljs-string">&quot;Ground truth mask&quot;</span>)
ax.set_axis_off()

plt.show() `,lang:"python",wrap:!1});var W=s(Z,6);a(W,{code:"ZnJvbSUyMHRvcmNoLnV0aWxzLmRhdGElMjBpbXBvcnQlMjBEYXRhc2V0JTBBaW1wb3J0JTIwdG9yY2glMEElMEFjbGFzcyUyMFNBTURhdGFzZXQoRGF0YXNldCklM0ElMEElMjAlMjBkZWYlMjBfX2luaXRfXyhzZWxmJTJDJTIwZGF0YXNldCUyQyUyMHByb2Nlc3NvciklM0ElMEElMjAlMjAlMjAlMjBzZWxmLmRhdGFzZXQlMjAlM0QlMjBkYXRhc2V0JTBBJTIwJTIwJTIwJTIwc2VsZi5wcm9jZXNzb3IlMjAlM0QlMjBwcm9jZXNzb3IlMEElMEElMjAlMjBkZWYlMjBfX2xlbl9fKHNlbGYpJTNBJTBBJTIwJTIwJTIwJTIwcmV0dXJuJTIwbGVuKHNlbGYuZGF0YXNldCklMEElMEElMjAlMjBkZWYlMjBfX2dldGl0ZW1fXyhzZWxmJTJDJTIwaWR4KSUzQSUwQSUyMCUyMCUyMCUyMGl0ZW0lMjAlM0QlMjBzZWxmLmRhdGFzZXQlNUJpZHglNUQlMEElMjAlMjAlMjAlMjBpbWFnZSUyMCUzRCUyMGl0ZW0lNUIlMjJpbWFnZSUyMiU1RCUwQSUyMCUyMCUyMCUyMHByb21wdCUyMCUzRCUyMGV2YWwoaXRlbSU1QiUyMnByb21wdCUyMiU1RCklNUIlMjJiYm94JTIyJTVEJTBBJTIwJTIwJTIwJTIwaW5wdXRzJTIwJTNEJTIwc2VsZi5wcm9jZXNzb3IoaW1hZ2UlMkMlMjBpbnB1dF9ib3hlcyUzRCU1QiU1QnByb21wdCU1RCU1RCUyQyUyMHJldHVybl90ZW5zb3JzJTNEJTIycHQlMjIpJTBBJTIwJTIwJTIwJTIwaW5wdXRzJTVCJTIyZ3JvdW5kX3RydXRoX21hc2slMjIlNUQlMjAlM0QlMjAobnAuYXJyYXkoaXRlbSU1QiUyMm1hc2slMjIlNUQpJTIwJTNFJTIwMCkuYXN0eXBlKG5wLmZsb2F0MzIpJTBBJTIwJTIwJTIwJTIwaW5wdXRzJTVCJTIyb3JpZ2luYWxfaW1hZ2Vfc2l6ZSUyMiU1RCUyMCUzRCUyMHRvcmNoLnRlbnNvcihpbWFnZS5zaXplJTVCJTNBJTNBLTElNUQpJTBBJTBBJTBBJTIwJTIwJTIwJTIwcmV0dXJuJTIwaW5wdXRz",highlighted:`<span class="hljs-keyword">from</span> torch.utils.data <span class="hljs-keyword">import</span> Dataset
<span class="hljs-keyword">import</span> torch

<span class="hljs-keyword">class</span> <span class="hljs-title class_">SAMDataset</span>(<span class="hljs-title class_ inherited__">Dataset</span>):
  <span class="hljs-keyword">def</span> <span class="hljs-title function_">__init__</span>(<span class="hljs-params">self, dataset, processor</span>):
    <span class="hljs-variable language_">self</span>.dataset = dataset
    <span class="hljs-variable language_">self</span>.processor = processor

  <span class="hljs-keyword">def</span> <span class="hljs-title function_">__len__</span>(<span class="hljs-params">self</span>):
    <span class="hljs-keyword">return</span> <span class="hljs-built_in">len</span>(<span class="hljs-variable language_">self</span>.dataset)

  <span class="hljs-keyword">def</span> <span class="hljs-title function_">__getitem__</span>(<span class="hljs-params">self, idx</span>):
    item = <span class="hljs-variable language_">self</span>.dataset[idx]
    image = item[<span class="hljs-string">&quot;image&quot;</span>]
    prompt = <span class="hljs-built_in">eval</span>(item[<span class="hljs-string">&quot;prompt&quot;</span>])[<span class="hljs-string">&quot;bbox&quot;</span>]
    inputs = <span class="hljs-variable language_">self</span>.processor(image, input_boxes=[[prompt]], return_tensors=<span class="hljs-string">&quot;pt&quot;</span>)
    inputs[<span class="hljs-string">&quot;ground_truth_mask&quot;</span>] = (np.array(item[<span class="hljs-string">&quot;mask&quot;</span>]) &gt; <span class="hljs-number">0</span>).astype(np.float32)
    inputs[<span class="hljs-string">&quot;original_image_size&quot;</span>] = torch.tensor(image.size[::-<span class="hljs-number">1</span>])


    <span class="hljs-keyword">return</span> inputs`,lang:"python",wrap:!1});var Q=s(W,4);a(Q,{code:"ZnJvbSUyMHRyYW5zZm9ybWVycyUyMGltcG9ydCUyMFNhbTJQcm9jZXNzb3IlMEElMEFwcm9jZXNzb3IlMjAlM0QlMjBTYW0yUHJvY2Vzc29yLmZyb21fcHJldHJhaW5lZCglMjJmYWNlYm9vayUyRnNhbTIuMS1oaWVyYS1zbWFsbCUyMiklMEF0cmFpbl9kYXRhc2V0JTIwJTNEJTIwU0FNRGF0YXNldChkYXRhc2V0JTNEdHJhaW5fZHMlMkMlMjBwcm9jZXNzb3IlM0Rwcm9jZXNzb3IpJTBBJTYwJTYwJTYwJUMyJUEwJTBBJTBBV2UlMjBuZWVkJTIwdG8lMjBkZWZpbmUlMjBhJTIwZGF0YSUyMGNvbGxhdG9yJTIwdGhhdCUyMHdpbGwlMjB0dXJuJTIwdmFyeWluZyUyMHNpemUlMjBvZiUyMGdyb3VuZCUyMHRydXRoJTIwbWFza3MlMjB0byUyMGJhdGNoZXMlMjBvZiUyMHJlc2hhcGVkJTIwbWFza3MlMjBpbiUyMHNhbWUlMjBzaGFwZS4lMjBXZSUyMHJlc2hhcGUlMjB0aGVtJTIwdXNpbmclMjBuZWFyZXN0JTIwbmVpZ2hib3IlMjBpbnRlcnBvbGF0aW9uLiUyMFdlJTIwYWxzbyUyMG1ha2UlMjBiYXRjaGVkJTIwdGVuc29ycyUyMGZvciUyMHJlc3QlMjBvZiUyMHRoZSUyMGVsZW1lbnRzJTIwaW4lMjB0aGUlMjBiYXRjaC4lMjBJZiUyMHlvdXIlMjBtYXNrcyUyMGFyZSUyMGFsbCUyMG9mJTIwc2FtZSUyMHNpemUlMkMlMjBmZWVsJTIwZnJlZSUyMHRvJTIwc2tpcCUyMHRoaXMlMjBzdGVwLiUwQSUwQSU2MCU2MCU2MHB5dGhvbiUwQWltcG9ydCUyMHRvcmNoLm5uLmZ1bmN0aW9uYWwlMjBhcyUyMEYlMEElMEFkZWYlMjBjb2xsYXRlX2ZuKGJhdGNoJTJDJTIwdGFyZ2V0X2h3JTNEKDI1NiUyQyUyMDI1NikpJTNBJTBBJTBBJTIwJTIwJTIwJTIwcGl4ZWxfdmFsdWVzJTIwJTNEJTIwdG9yY2guY2F0KCU1Qml0ZW0lNUIlMjJwaXhlbF92YWx1ZXMlMjIlNUQlMjBmb3IlMjBpdGVtJTIwaW4lMjBiYXRjaCU1RCUyQyUyMGRpbSUzRDApJTBBJTIwJTIwJTIwJTIwb3JpZ2luYWxfc2l6ZXMlMjAlM0QlMjB0b3JjaC5zdGFjayglNUJpdGVtJTVCJTIyb3JpZ2luYWxfc2l6ZXMlMjIlNUQlMjBmb3IlMjBpdGVtJTIwaW4lMjBiYXRjaCU1RCklMEElMjAlMjAlMjAlMjBpbnB1dF9ib3hlcyUyMCUzRCUyMHRvcmNoLmNhdCglNUJpdGVtJTVCJTIyaW5wdXRfYm94ZXMlMjIlNUQlMjBmb3IlMjBpdGVtJTIwaW4lMjBiYXRjaCU1RCUyQyUyMGRpbSUzRDApJTBBJTIwJTIwJTIwJTIwZ3JvdW5kX3RydXRoX21hc2tzJTIwJTNEJTIwdG9yY2guY2F0KCU1QiUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMEYuaW50ZXJwb2xhdGUoJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwdG9yY2guYXNfdGVuc29yKHglNUIlMjJncm91bmRfdHJ1dGhfbWFzayUyMiU1RCkudW5zcXVlZXplKDApLnVuc3F1ZWV6ZSgwKS5mbG9hdCgpJTJDJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwc2l6ZSUzRCgyNTYlMkMlMjAyNTYpJTJDJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwbW9kZSUzRCUyMm5lYXJlc3QlMjIlMEElMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjApJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwZm9yJTIweCUyMGluJTIwYmF0Y2glMEElMjAlMjAlMjAlMjAlNUQlMkMlMjBkaW0lM0QwKS5sb25nKCklMEElMEElMjAlMjAlMjAlMjByZXR1cm4lMjAlN0IlMEElMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjJwaXhlbF92YWx1ZXMlMjIlM0ElMjBwaXhlbF92YWx1ZXMlMkMlMEElMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjJvcmlnaW5hbF9zaXplcyUyMiUzQSUyMG9yaWdpbmFsX3NpemVzJTJDJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIyaW5wdXRfYm94ZXMlMjIlM0ElMjBpbnB1dF9ib3hlcyUyQyUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMmdyb3VuZF90cnV0aF9tYXNrJTIyJTNBJTIwZ3JvdW5kX3RydXRoX21hc2tzJTJDJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIyb3JpZ2luYWxfaW1hZ2Vfc2l6ZSUyMiUzQSUyMHRvcmNoLnN0YWNrKCU1Qml0ZW0lNUIlMjJvcmlnaW5hbF9pbWFnZV9zaXplJTIyJTVEJTIwZm9yJTIwaXRlbSUyMGluJTIwYmF0Y2glNUQpJTJDJTBBJTIwJTIwJTIwJTIwJTdEJTBBJTBBZnJvbSUyMHRvcmNoLnV0aWxzLmRhdGElMjBpbXBvcnQlMjBEYXRhTG9hZGVyJTBBdHJhaW5fZGF0YWxvYWRlciUyMCUzRCUyMERhdGFMb2FkZXIoJTBBJTIwJTIwJTIwJTIwdHJhaW5fZGF0YXNldCUyQyUwQSUyMCUyMCUyMCUyMGJhdGNoX3NpemUlM0Q0JTJDJTBBJTIwJTIwJTIwJTIwc2h1ZmZsZSUzRFRydWUlMkMlMEElMjAlMjAlMjAlMjBjb2xsYXRlX2ZuJTNEY29sbGF0ZV9mbiUyQyUwQSk=",highlighted:`<span class="hljs-keyword">from</span> transformers <span class="hljs-keyword">import</span> Sam2Processor

processor = Sam2Processor.from_pretrained(<span class="hljs-string">&quot;facebook/sam2.1-hiera-small&quot;</span>)
train_dataset = SAMDataset(dataset=train_ds, processor=processor)
\`\`\` 

We need to define a data collator that will turn varying size of ground truth masks to batches of reshaped masks <span class="hljs-keyword">in</span> same shape. We reshape them using nearest neighbor interpolation. We also make batched tensors <span class="hljs-keyword">for</span> rest of the elements <span class="hljs-keyword">in</span> the batch. If your masks are <span class="hljs-built_in">all</span> of same size, feel free to skip this step.

\`\`\`python
<span class="hljs-keyword">import</span> torch.nn.functional <span class="hljs-keyword">as</span> F

<span class="hljs-keyword">def</span> <span class="hljs-title function_">collate_fn</span>(<span class="hljs-params">batch, target_hw=(<span class="hljs-params"><span class="hljs-number">256</span>, <span class="hljs-number">256</span></span>)</span>):

    pixel_values = torch.cat([item[<span class="hljs-string">&quot;pixel_values&quot;</span>] <span class="hljs-keyword">for</span> item <span class="hljs-keyword">in</span> batch], dim=<span class="hljs-number">0</span>)
    original_sizes = torch.stack([item[<span class="hljs-string">&quot;original_sizes&quot;</span>] <span class="hljs-keyword">for</span> item <span class="hljs-keyword">in</span> batch])
    input_boxes = torch.cat([item[<span class="hljs-string">&quot;input_boxes&quot;</span>] <span class="hljs-keyword">for</span> item <span class="hljs-keyword">in</span> batch], dim=<span class="hljs-number">0</span>)
    ground_truth_masks = torch.cat([
        F.interpolate(
            torch.as_tensor(x[<span class="hljs-string">&quot;ground_truth_mask&quot;</span>]).unsqueeze(<span class="hljs-number">0</span>).unsqueeze(<span class="hljs-number">0</span>).<span class="hljs-built_in">float</span>(),
            size=(<span class="hljs-number">256</span>, <span class="hljs-number">256</span>),
            mode=<span class="hljs-string">&quot;nearest&quot;</span>
        )
        <span class="hljs-keyword">for</span> x <span class="hljs-keyword">in</span> batch
    ], dim=<span class="hljs-number">0</span>).long()

    <span class="hljs-keyword">return</span> {
        <span class="hljs-string">&quot;pixel_values&quot;</span>: pixel_values,
        <span class="hljs-string">&quot;original_sizes&quot;</span>: original_sizes,
        <span class="hljs-string">&quot;input_boxes&quot;</span>: input_boxes,
        <span class="hljs-string">&quot;ground_truth_mask&quot;</span>: ground_truth_masks,
        <span class="hljs-string">&quot;original_image_size&quot;</span>: torch.stack([item[<span class="hljs-string">&quot;original_image_size&quot;</span>] <span class="hljs-keyword">for</span> item <span class="hljs-keyword">in</span> batch]),
    }

<span class="hljs-keyword">from</span> torch.utils.data <span class="hljs-keyword">import</span> DataLoader
train_dataloader = DataLoader(
    train_dataset,
    batch_size=<span class="hljs-number">4</span>,
    shuffle=<span class="hljs-literal">True</span>,
    collate_fn=collate_fn,
)`,lang:"python",wrap:!1});var N=s(Q,4);a(N,{code:"YmF0Y2glMjAlM0QlMjBuZXh0KGl0ZXIodHJhaW5fZGF0YWxvYWRlcikpJTBBZm9yJTIwayUyQ3YlMjBpbiUyMGJhdGNoLml0ZW1zKCklM0ElMEElMjAlMjBwcmludChrJTJDdi5zaGFwZSklMEElMEElMjMlMjBwaXhlbF92YWx1ZXMlMjB0b3JjaC5TaXplKCU1QjQlMkMlMjAzJTJDJTIwMTAyNCUyQyUyMDEwMjQlNUQpJTBBJTIzJTIwb3JpZ2luYWxfc2l6ZXMlMjB0b3JjaC5TaXplKCU1QjQlMkMlMjAxJTJDJTIwMiU1RCklMEElMjMlMjBpbnB1dF9ib3hlcyUyMHRvcmNoLlNpemUoJTVCNCUyQyUyMDElMkMlMjA0JTVEKSUwQSUyMyUyMGdyb3VuZF90cnV0aF9tYXNrJTIwdG9yY2guU2l6ZSglNUI0JTJDJTIwMSUyQyUyMDI1NiUyQyUyMDI1NiU1RCklMEElMjNvcmlnaW5hbF9pbWFnZV9zaXplJTIwdG9yY2guU2l6ZSglNUI0JTJDJTIwMiU1RCk=",highlighted:`batch = <span class="hljs-built_in">next</span>(<span class="hljs-built_in">iter</span>(train_dataloader))
<span class="hljs-keyword">for</span> k,v <span class="hljs-keyword">in</span> batch.items():
  <span class="hljs-built_in">print</span>(k,v.shape)

<span class="hljs-comment"># pixel_values torch.Size([4, 3, 1024, 1024])</span>
<span class="hljs-comment"># original_sizes torch.Size([4, 1, 2])</span>
<span class="hljs-comment"># input_boxes torch.Size([4, 1, 4])</span>
<span class="hljs-comment"># ground_truth_mask torch.Size([4, 1, 256, 256])</span>
<span class="hljs-comment">#original_image_size torch.Size([4, 2])</span>`,lang:"python",wrap:!1});var G=s(N,4);a(G,{code:"ZnJvbSUyMHRyYW5zZm9ybWVycyUyMGltcG9ydCUyMFNhbTJNb2RlbCUwQSUwQW1vZGVsJTIwJTNEJTIwU2FtMk1vZGVsLmZyb21fcHJldHJhaW5lZCglMjJmYWNlYm9vayUyRnNhbTIuMS1oaWVyYS1zbWFsbCUyMiklMEElMEFmb3IlMjBuYW1lJTJDJTIwcGFyYW0lMjBpbiUyMG1vZGVsLm5hbWVkX3BhcmFtZXRlcnMoKSUzQSUwQSUyMCUyMGlmJTIwbmFtZS5zdGFydHN3aXRoKCUyMnZpc2lvbl9lbmNvZGVyJTIyKSUyMG9yJTIwbmFtZS5zdGFydHN3aXRoKCUyMnByb21wdF9lbmNvZGVyJTIyKSUzQSUwQSUyMCUyMCUyMCUyMHBhcmFtLnJlcXVpcmVzX2dyYWRfKEZhbHNlKSUwQSU2MCU2MCU2MCVDMiVBMCUwQSUwQVdlJTIwY2FuJTIwbm93JTIwZGVmaW5lJTIwdGhlJTIwb3B0aW1pemVyJTIwYW5kJTIwdGhlJTIwbG9zcyUyMGZ1bmN0aW9uLiUwQSU2MCU2MCU2MHB5dGhvbiUyMCUwQWZyb20lMjB0b3JjaC5vcHRpbSUyMGltcG9ydCUyMEFkYW0lMEFpbXBvcnQlMjBtb25haSUwQSUwQW9wdGltaXplciUyMCUzRCUyMEFkYW0obW9kZWwubWFza19kZWNvZGVyLnBhcmFtZXRlcnMoKSUyQyUyMGxyJTNEMWUtNSUyQyUyMHdlaWdodF9kZWNheSUzRDApJTBBc2VnX2xvc3MlMjAlM0QlMjBtb25haS5sb3NzZXMuRGljZUNFTG9zcyhzaWdtb2lkJTNEVHJ1ZSUyQyUyMHNxdWFyZWRfcHJlZCUzRFRydWUlMkMlMjByZWR1Y3Rpb24lM0QnbWVhbicp",highlighted:`<span class="hljs-keyword">from</span> transformers <span class="hljs-keyword">import</span> Sam2Model

model = Sam2Model.from_pretrained(<span class="hljs-string">&quot;facebook/sam2.1-hiera-small&quot;</span>)

<span class="hljs-keyword">for</span> name, param <span class="hljs-keyword">in</span> model.named_parameters():
  <span class="hljs-keyword">if</span> name.startswith(<span class="hljs-string">&quot;vision_encoder&quot;</span>) <span class="hljs-keyword">or</span> name.startswith(<span class="hljs-string">&quot;prompt_encoder&quot;</span>):
    param.requires_grad_(<span class="hljs-literal">False</span>)
\`\`\` 

We can now define the optimizer <span class="hljs-keyword">and</span> the loss function.
\`\`\`python 
<span class="hljs-keyword">from</span> torch.optim <span class="hljs-keyword">import</span> Adam
<span class="hljs-keyword">import</span> monai

optimizer = Adam(model.mask_decoder.parameters(), lr=<span class="hljs-number">1e-5</span>, weight_decay=<span class="hljs-number">0</span>)
seg_loss = monai.losses.DiceCELoss(sigmoid=<span class="hljs-literal">True</span>, squared_pred=<span class="hljs-literal">True</span>, reduction=<span class="hljs-string">&#x27;mean&#x27;</span>)`,lang:"python",wrap:!1});var X=s(G,4);a(X,{code:"aW1wb3J0JTIwbWF0cGxvdGxpYi5weXBsb3QlMjBhcyUyMHBsdCUwQSUwQWl0ZW0lMjAlM0QlMjB2YWxfZHMlNUIxJTVEJTBBaW1nJTIwJTNEJTIwaXRlbSU1QiUyMmltYWdlJTIyJTVEJTBBYmJveCUyMCUzRCUyMGpzb24ubG9hZHMoaXRlbSU1QiUyMnByb21wdCUyMiU1RCklNUIlMjJiYm94JTIyJTVEJTBBaW5wdXRzJTIwJTNEJTIwcHJvY2Vzc29yKGltYWdlcyUzRGltZyUyQyUyMGlucHV0X2JveGVzJTNEJTVCJTVCYmJveCU1RCU1RCUyQyUyMHJldHVybl90ZW5zb3JzJTNEJTIycHQlMjIpLnRvKG1vZGVsLmRldmljZSklMEElMEF3aXRoJTIwdG9yY2gubm9fZ3JhZCgpJTNBJTBBJTIwJTIwb3V0cHV0cyUyMCUzRCUyMG1vZGVsKCoqaW5wdXRzKSUwQSUwQW1hc2tzJTIwJTNEJTIwcHJvY2Vzc29yLnBvc3RfcHJvY2Vzc19tYXNrcyhvdXRwdXRzLnByZWRfbWFza3MuY3B1KCklMkMlMjBpbnB1dHMlNUIlMjJvcmlnaW5hbF9zaXplcyUyMiU1RCklNUIwJTVEJTBBcHJlZHMlMjAlM0QlMjBtYXNrcy5zcXVlZXplKDApJTBBbWFzayUyMCUzRCUyMChwcmVkcyU1QjAlNUQlMjAlM0UlMjAwKS5jcHUoKS5udW1weSgpJTBBJTBBb3ZlcmxheSUyMCUzRCUyMG5wLmFzYXJyYXkoaW1nJTJDJTIwZHR5cGUlM0RucC51aW50OCkuY29weSgpJTBBb3ZlcmxheSU1Qm1hc2slNUQlMjAlM0QlMjAwLjU1JTIwKiUyMG92ZXJsYXklNUJtYXNrJTVEJTIwJTJCJTIwMC40NSUyMColMjBucC5hcnJheSglNUIwJTJDJTIwMjU1JTJDJTIwMCU1RCUyQyUyMGR0eXBlJTNEbnAuZmxvYXQzMiklMEElMEFwbHQuaW1zaG93KG92ZXJsYXkpJTBBcGx0LmF4aXMoJTIyb2ZmJTIyKSUwQXBsdC5zaG93KCk=",highlighted:`<span class="hljs-keyword">import</span> matplotlib.pyplot <span class="hljs-keyword">as</span> plt

item = val_ds[<span class="hljs-number">1</span>]
img = item[<span class="hljs-string">&quot;image&quot;</span>]
bbox = json.loads(item[<span class="hljs-string">&quot;prompt&quot;</span>])[<span class="hljs-string">&quot;bbox&quot;</span>]
inputs = processor(images=img, input_boxes=[[bbox]], return_tensors=<span class="hljs-string">&quot;pt&quot;</span>).to(model.device)

<span class="hljs-keyword">with</span> torch.no_grad():
  outputs = model(**inputs)

masks = processor.post_process_masks(outputs.pred_masks.cpu(), inputs[<span class="hljs-string">&quot;original_sizes&quot;</span>])[<span class="hljs-number">0</span>]
preds = masks.squeeze(<span class="hljs-number">0</span>)
mask = (preds[<span class="hljs-number">0</span>] &gt; <span class="hljs-number">0</span>).cpu().numpy()

overlay = np.asarray(img, dtype=np.uint8).copy()
overlay[mask] = <span class="hljs-number">0.55</span> * overlay[mask] + <span class="hljs-number">0.45</span> * np.array([<span class="hljs-number">0</span>, <span class="hljs-number">255</span>, <span class="hljs-number">0</span>], dtype=np.float32)

plt.imshow(overlay)
plt.axis(<span class="hljs-string">&quot;off&quot;</span>)
plt.show()`,lang:"python",wrap:!1});var z=s(X,6);a(z,{code:"ZnJvbSUyMFBJTCUyMGltcG9ydCUyMEltYWdlJTBBaW1wb3J0JTIwdHJhY2tpbyUwQWltcG9ydCUyMGpzb24lMEElMEElMEElNDB0b3JjaC5ub19ncmFkKCklMEFkZWYlMjBwcmVkaWN0X2ZuKGltZyUyQyUyMGJib3gpJTNBJTBBJTBBJTIwJTIwaW5wdXRzJTIwJTNEJTIwcHJvY2Vzc29yKGltYWdlcyUzRGltZyUyQyUyMGlucHV0X2JveGVzJTNEJTVCJTVCYmJveCU1RCU1RCUyQyUyMHJldHVybl90ZW5zb3JzJTNEJTIycHQlMjIpLnRvKG1vZGVsLmRldmljZSklMEElMEElMjAlMjB3aXRoJTIwdG9yY2gubm9fZ3JhZCgpJTNBJTBBJTIwJTIwJTIwJTIwJTIwJTIwb3V0cHV0cyUyMCUzRCUyMG1vZGVsKCoqaW5wdXRzKSUwQSUwQSUyMCUyMG1hc2tzJTIwJTNEJTIwcHJvY2Vzc29yLnBvc3RfcHJvY2Vzc19tYXNrcyhvdXRwdXRzLnByZWRfbWFza3MuY3B1KCklMkMlMjBpbnB1dHMlNUIlMjJvcmlnaW5hbF9zaXplcyUyMiU1RCklNUIwJTVEJTBBJTIwJTIwcmV0dXJuJTIwbWFza3MlMEElMEFkZWYlMjBsb2dfZXZhbF9tYXNrc190cmFja2lvKGRhdGFzZXQlMkMlMjBpbmRpY2VzJTJDJTIwc3RlcCUyQyUyMHByZWRpY3RfZm4lMkMlMjAlMjBwcm9qZWN0JTNETm9uZSUyQyUyMHNhbXBsZV9jYXAlM0Q4KSUzQSUwQSUyMCUyMCUyMCUyMGxvZ3MlMjAlM0QlMjAlN0IlMjJldmFsJTJGc3RlcCUyMiUzQSUyMGludChzdGVwKSU3RCUwQSUyMCUyMCUyMCUyMGZvciUyMGlkeCUyMGluJTIwaW5kaWNlcyU1QiUzQXNhbXBsZV9jYXAlNUQlM0ElMEElMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjBpdGVtJTIwJTNEJTIwZGF0YXNldCU1QmlkeCU1RCUyMCUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMGltZyUyMCUzRCUyMGl0ZW0lNUIlMjJpbWFnZSUyMiU1RCUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMGJib3glMjAlM0QlMjBqc29uLmxvYWRzKGl0ZW0lNUIlMjJwcm9tcHQlMjIlNUQpJTVCJTIyYmJveCUyMiU1RCUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMHByZWRzJTIwJTNEJTIwcHJlZGljdF9mbihpbWclMkMlMjBiYm94KSUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMHByZWRzJTIwJTNEJTIwcHJlZHMuc3F1ZWV6ZSgwKSUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMG1hc2slMjAlM0QlMjAocHJlZHMlNUIwJTVEJTIwJTNFJTIwMCkuY3B1KCkubnVtcHkoKSUyMCUyMCUwQSUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMG92ZXJsYXklMjAlM0QlMjBucC5hc2FycmF5KGltZyUyQyUyMGR0eXBlJTNEbnAudWludDgpLmNvcHkoKSUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMG92ZXJsYXklNUJtYXNrJTVEJTIwJTNEJTIwMC41NSUyMColMjBvdmVybGF5JTVCbWFzayU1RCUyMCUyQiUyMDAuNDUlMjAqJTIwbnAuYXJyYXkoJTVCMCUyQyUyMDI1NSUyQyUyMDAlNUQlMkMlMjBkdHlwZSUzRG5wLmZsb2F0MzIpJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwbG9ncyU1QmYlMjIlN0JpZHglN0QlMkZvdmVybGF5JTIyJTVEJTIwJTNEJTIwdHJhY2tpby5JbWFnZShvdmVybGF5JTJDJTIwY2FwdGlvbiUzRCUyMm92ZXJsYXklMjIpJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTBBJTIwJTIwJTIwJTIwdHJhY2tpby5sb2cobG9ncyk=",highlighted:`<span class="hljs-keyword">from</span> PIL <span class="hljs-keyword">import</span> Image
<span class="hljs-keyword">import</span> trackio
<span class="hljs-keyword">import</span> json


<span class="hljs-meta">@torch.no_grad()</span>
<span class="hljs-keyword">def</span> <span class="hljs-title function_">predict_fn</span>(<span class="hljs-params">img, bbox</span>):

  inputs = processor(images=img, input_boxes=[[bbox]], return_tensors=<span class="hljs-string">&quot;pt&quot;</span>).to(model.device)

  <span class="hljs-keyword">with</span> torch.no_grad():
      outputs = model(**inputs)

  masks = processor.post_process_masks(outputs.pred_masks.cpu(), inputs[<span class="hljs-string">&quot;original_sizes&quot;</span>])[<span class="hljs-number">0</span>]
  <span class="hljs-keyword">return</span> masks

<span class="hljs-keyword">def</span> <span class="hljs-title function_">log_eval_masks_trackio</span>(<span class="hljs-params">dataset, indices, step, predict_fn,  project=<span class="hljs-literal">None</span>, sample_cap=<span class="hljs-number">8</span></span>):
    logs = {<span class="hljs-string">&quot;eval/step&quot;</span>: <span class="hljs-built_in">int</span>(step)}
    <span class="hljs-keyword">for</span> idx <span class="hljs-keyword">in</span> indices[:sample_cap]:
        item = dataset[idx] 
        img = item[<span class="hljs-string">&quot;image&quot;</span>]
        bbox = json.loads(item[<span class="hljs-string">&quot;prompt&quot;</span>])[<span class="hljs-string">&quot;bbox&quot;</span>]
        preds = predict_fn(img, bbox)
        preds = preds.squeeze(<span class="hljs-number">0</span>)
        mask = (preds[<span class="hljs-number">0</span>] &gt; <span class="hljs-number">0</span>).cpu().numpy()  

        overlay = np.asarray(img, dtype=np.uint8).copy()
        overlay[mask] = <span class="hljs-number">0.55</span> * overlay[mask] + <span class="hljs-number">0.45</span> * np.array([<span class="hljs-number">0</span>, <span class="hljs-number">255</span>, <span class="hljs-number">0</span>], dtype=np.float32)
        logs[<span class="hljs-string">f&quot;<span class="hljs-subst">{idx}</span>/overlay&quot;</span>] = trackio.Image(overlay, caption=<span class="hljs-string">&quot;overlay&quot;</span>)
        
    trackio.log(logs)`,lang:"python",wrap:!1});var Y=s(z,6);a(Y,{code:"ZnJvbSUyMHRxZG0lMjBpbXBvcnQlMjB0cWRtJTBBZnJvbSUyMHN0YXRpc3RpY3MlMjBpbXBvcnQlMjBtZWFuJTBBaW1wb3J0JTIwdHJhY2tpbyUwQWltcG9ydCUyMHRvcmNoJTBBJTBBbnVtX2Vwb2NocyUyMCUzRCUyMDMwJTBBJTBBZGV2aWNlJTIwJTNEJTIwdG9yY2guYWNjZWxlcmF0b3IuY3VycmVudF9hY2NlbGVyYXRvcigpLnR5cGUlMjBpZiUyMHRvcmNoLmFjY2VsZXJhdG9yLmlzX2F2YWlsYWJsZSgpJTIwZWxzZSUyMCUyMmNwdSUyMiUwQW1vZGVsLnRvKGRldmljZSklMEElMEFtb2RlbC50cmFpbigpJTBBdHJhY2tpby5pbml0KHByb2plY3QlM0QlMjJtYXNrLWV2YWwlMjIpJTBBZm9yJTIwZXBvY2glMjBpbiUyMHJhbmdlKG51bV9lcG9jaHMpJTNBJTBBJTIwJTIwJTIwJTIwZXBvY2hfbG9zc2VzJTIwJTNEJTIwJTVCJTVEJTBBJTIwJTIwJTIwJTIwZm9yJTIwYmF0Y2glMjBpbiUyMHRxZG0odHJhaW5fZGF0YWxvYWRlciklM0ElMEElMjAlMjAlMjAlMjAlMjAlMjBvdXRwdXRzJTIwJTNEJTIwbW9kZWwocGl4ZWxfdmFsdWVzJTNEYmF0Y2glNUIlMjJwaXhlbF92YWx1ZXMlMjIlNUQudG8oZGV2aWNlKSUyQyUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMGlucHV0X2JveGVzJTNEYmF0Y2glNUIlMjJpbnB1dF9ib3hlcyUyMiU1RC50byhkZXZpY2UpJTJDJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwbXVsdGltYXNrX291dHB1dCUzREZhbHNlKSUwQSUwQSUyMCUyMCUyMCUyMCUyMCUyMHByZWRpY3RlZF9tYXNrcyUyMCUzRCUyMG91dHB1dHMucHJlZF9tYXNrcy5zcXVlZXplKDEpJTBBJTIwJTIwJTIwJTIwJTIwJTIwZ3JvdW5kX3RydXRoX21hc2tzJTIwJTNEJTIwYmF0Y2glNUIlMjJncm91bmRfdHJ1dGhfbWFzayUyMiU1RC5mbG9hdCgpLnRvKGRldmljZSklMEElMjAlMjAlMjAlMjAlMjAlMjBsb3NzJTIwJTNEJTIwc2VnX2xvc3MocHJlZGljdGVkX21hc2tzJTJDJTIwZ3JvdW5kX3RydXRoX21hc2tzKSUwQSUwQSUyMCUyMCUyMCUyMCUyMCUyMG9wdGltaXplci56ZXJvX2dyYWQoKSUwQSUyMCUyMCUyMCUyMCUyMCUyMGxvc3MuYmFja3dhcmQoKSUwQSUwQSUyMCUyMCUyMCUyMCUyMCUyMG9wdGltaXplci5zdGVwKCklMEElMjAlMjAlMjAlMjAlMjAlMjBlcG9jaF9sb3NzZXMuYXBwZW5kKGxvc3MuaXRlbSgpKSUwQSUyMCUyMCUyMCUyMCUyMCUyMCUwQSUyMCUyMCUyMCUyMGxvZ19ldmFsX21hc2tzX3RyYWNraW8oZGF0YXNldCUzRHZhbF9kcyUyQyUyMGluZGljZXMlM0QlNUIwJTJDJTIwMyUyQyUyMDYlMkMlMjA5JTVEJTJDJTIwc3RlcCUzRGVwb2NoJTJDJTIwcHJlZGljdF9mbiUzRHByZWRpY3RfZm4lMkMlMjBwcm9qZWN0JTNEJTIybWFzay1ldmFsJTIyKSUwQSUyMCUyMCUyMCUyMHByaW50KGYnRXBvY2glM0ElMjAlN0JlcG9jaCU3RCcpJTBBJTIwJTIwJTIwJTIwcHJpbnQoZidNZWFuJTIwbG9zcyUzQSUyMCU3Qm1lYW4oZXBvY2hfbG9zc2VzKSU3RCcpJTBBJTIwJTIwJTIwJTIwdHJhY2tpby5sb2coJTdCJTIybG9zcyUyMiUzQSUyMG1lYW4oZXBvY2hfbG9zc2VzKSU3RCklMEElMEF0cmFja2lvLmZpbmlzaCgp",highlighted:`<span class="hljs-keyword">from</span> tqdm <span class="hljs-keyword">import</span> tqdm
<span class="hljs-keyword">from</span> statistics <span class="hljs-keyword">import</span> mean
<span class="hljs-keyword">import</span> trackio
<span class="hljs-keyword">import</span> torch

num_epochs = <span class="hljs-number">30</span>

device = torch.accelerator.current_accelerator().<span class="hljs-built_in">type</span> <span class="hljs-keyword">if</span> torch.accelerator.is_available() <span class="hljs-keyword">else</span> <span class="hljs-string">&quot;cpu&quot;</span>
model.to(device)

model.train()
trackio.init(project=<span class="hljs-string">&quot;mask-eval&quot;</span>)
<span class="hljs-keyword">for</span> epoch <span class="hljs-keyword">in</span> <span class="hljs-built_in">range</span>(num_epochs):
    epoch_losses = []
    <span class="hljs-keyword">for</span> batch <span class="hljs-keyword">in</span> tqdm(train_dataloader):
      outputs = model(pixel_values=batch[<span class="hljs-string">&quot;pixel_values&quot;</span>].to(device),
                      input_boxes=batch[<span class="hljs-string">&quot;input_boxes&quot;</span>].to(device),
                      multimask_output=<span class="hljs-literal">False</span>)

      predicted_masks = outputs.pred_masks.squeeze(<span class="hljs-number">1</span>)
      ground_truth_masks = batch[<span class="hljs-string">&quot;ground_truth_mask&quot;</span>].<span class="hljs-built_in">float</span>().to(device)
      loss = seg_loss(predicted_masks, ground_truth_masks)

      optimizer.zero_grad()
      loss.backward()

      optimizer.step()
      epoch_losses.append(loss.item())
      
    log_eval_masks_trackio(dataset=val_ds, indices=[<span class="hljs-number">0</span>, <span class="hljs-number">3</span>, <span class="hljs-number">6</span>, <span class="hljs-number">9</span>], step=epoch, predict_fn=predict_fn, project=<span class="hljs-string">&quot;mask-eval&quot;</span>)
    <span class="hljs-built_in">print</span>(<span class="hljs-string">f&#x27;Epoch: <span class="hljs-subst">{epoch}</span>&#x27;</span>)
    <span class="hljs-built_in">print</span>(<span class="hljs-string">f&#x27;Mean loss: <span class="hljs-subst">{mean(epoch_losses)}</span>&#x27;</span>)
    trackio.log({<span class="hljs-string">&quot;loss&quot;</span>: mean(epoch_losses)})

trackio.finish()`,lang:"python",wrap:!1});var f=s(Y,4);a(f,{code:"aW1wb3J0JTIwbWF0cGxvdGxpYi5weXBsb3QlMjBhcyUyMHBsdCUwQSUwQWl0ZW0lMjAlM0QlMjB2YWxfZHMlNUIxJTVEJTBBaW1nJTIwJTNEJTIwaXRlbSU1QiUyMmltYWdlJTIyJTVEJTBBYmJveCUyMCUzRCUyMGpzb24ubG9hZHMoaXRlbSU1QiUyMnByb21wdCUyMiU1RCklNUIlMjJiYm94JTIyJTVEJTBBJTBBaW5wdXRzJTIwJTNEJTIwcHJvY2Vzc29yKGltYWdlcyUzRGltZyUyQyUyMGlucHV0X2JveGVzJTNEJTVCJTVCYmJveCU1RCU1RCUyQyUyMHJldHVybl90ZW5zb3JzJTNEJTIycHQlMjIpLnRvKG1vZGVsLmRldmljZSklMEElMEF3aXRoJTIwdG9yY2gubm9fZ3JhZCgpJTNBJTBBJTIwJTIwb3V0cHV0cyUyMCUzRCUyMG1vZGVsKCoqaW5wdXRzKSUwQSUwQXByZWRzJTIwJTNEJTIwcHJvY2Vzc29yLnBvc3RfcHJvY2Vzc19tYXNrcyhvdXRwdXRzLnByZWRfbWFza3MuY3B1KCklMkMlMjBpbnB1dHMlNUIlMjJvcmlnaW5hbF9zaXplcyUyMiU1RCklNUIwJTVEJTBBJTBBcHJlZHMlMjAlM0QlMjBwcmVkcy5zcXVlZXplKDApJTBBbWFzayUyMCUzRCUyMChwcmVkcyU1QjAlNUQlMjAlM0UlMjAwKS5jcHUoKS5udW1weSgpJTBBJTBBb3ZlcmxheSUyMCUzRCUyMG5wLmFzYXJyYXkoaW1nJTJDJTIwZHR5cGUlM0RucC51aW50OCkuY29weSgpJTBBb3ZlcmxheSU1Qm1hc2slNUQlMjAlM0QlMjAwLjU1JTIwKiUyMG92ZXJsYXklNUJtYXNrJTVEJTIwJTJCJTIwMC40NSUyMColMjBucC5hcnJheSglNUIwJTJDJTIwMjU1JTJDJTIwMCU1RCUyQyUyMGR0eXBlJTNEbnAuZmxvYXQzMiklMEElMEFwbHQuaW1zaG93KG92ZXJsYXkpJTBBcGx0LmF4aXMoJTIyb2ZmJTIyKSUwQXBsdC5zaG93KCk=",highlighted:`<span class="hljs-keyword">import</span> matplotlib.pyplot <span class="hljs-keyword">as</span> plt

item = val_ds[<span class="hljs-number">1</span>]
img = item[<span class="hljs-string">&quot;image&quot;</span>]
bbox = json.loads(item[<span class="hljs-string">&quot;prompt&quot;</span>])[<span class="hljs-string">&quot;bbox&quot;</span>]

inputs = processor(images=img, input_boxes=[[bbox]], return_tensors=<span class="hljs-string">&quot;pt&quot;</span>).to(model.device)

<span class="hljs-keyword">with</span> torch.no_grad():
  outputs = model(**inputs)

preds = processor.post_process_masks(outputs.pred_masks.cpu(), inputs[<span class="hljs-string">&quot;original_sizes&quot;</span>])[<span class="hljs-number">0</span>]

preds = preds.squeeze(<span class="hljs-number">0</span>)
mask = (preds[<span class="hljs-number">0</span>] &gt; <span class="hljs-number">0</span>).cpu().numpy()

overlay = np.asarray(img, dtype=np.uint8).copy()
overlay[mask] = <span class="hljs-number">0.55</span> * overlay[mask] + <span class="hljs-number">0.45</span> * np.array([<span class="hljs-number">0</span>, <span class="hljs-number">255</span>, <span class="hljs-number">0</span>], dtype=np.float32)

plt.imshow(overlay)
plt.axis(<span class="hljs-string">&quot;off&quot;</span>)
plt.show()`,lang:"python",wrap:!1});var A=s(f,6);q(A,{source:"https://github.com/huggingface/transformers/blob/main/docs/source/en/tasks/mask_generation.md"}),$(2),E(x,n),O()}export{ts as component};
