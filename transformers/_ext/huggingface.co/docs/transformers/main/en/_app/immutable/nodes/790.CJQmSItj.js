import"../chunks/DsnmJJEf.js";import{i as d,h as u,C,H as g,a as l,E as B,s as Z}from"../chunks/gt1rH2aQ.js";import{p as W,o as k,s,f as A,a as U,b as f,c as h,n as Q}from"../chunks/BovLmb3z.js";const G='{"title":"Training Vision Models using Backbone API","local":"training-vision-models-using-backbone-api","sections":[],"depth":1}';var R=h('<meta name="hf:doc:metadata"/>'),_=h('<p></p> <!> <!> <p>Computer vision workflows follow a common pattern. Use a pre-trained backbone for feature extraction (<a href="../model_doc/vit">ViT</a>, <a href="../model_doc/dinov3">DINOv3</a>). Add a “neck” for feature enhancement. Attach a task-specific head (<a href="../model_doc/detr">DETR</a> for object detection, <a href="../model_doc/maskformer">MaskFormer</a> for segmentation).</p> <p>The Transformers library implements these models and the <a href="../backbones">backbone API</a> lets you swap different backbones and heads with minimal code.</p> <p><img src="https://huggingface.co/datasets/huggingface/documentation-images/resolve/main/transformers/Backbone.png" alt="Backbone Explanation"/></p> <p>This guide combines <a href="https://huggingface.co/facebook/dinov3-convnext-large-pretrain-lvd1689m" rel="nofollow">DINOv3 with ConvNext architecture</a> and a <a href="https://huggingface.co/facebook/detr-resnet-50" rel="nofollow">DETR head</a>. You’ll train on the <a href="https://huggingface.co/datasets/merve/license-plates" rel="nofollow">license plate detection dataset</a>. DINOv3 delivers the best performance as of this writing.</p> <blockquote class="note"><p>This model requires access approval. Visit <a href="https://huggingface.co/facebook/dinov3-convnext-large-pretrain-lvd1689m" rel="nofollow">the model repository</a> to request access.</p></blockquote> <p>Install <a href="https://github.com/gradio-app/trackio" rel="nofollow">trackio</a> for experiment tracking and <a href="https://albumentations.ai/" rel="nofollow">albumentations</a> for data augmentation. Use the latest transformers version.</p> <!> <p>Initialize <a href="/docs/transformers/main/en/model_doc/detr#transformers.DetrConfig">DetrConfig</a> with the pre-trained DINOv3 ConvNext backbone. Use <code>num_labels=1</code> to detect the license plate bounding boxes. Create <a href="/docs/transformers/main/en/model_doc/detr#transformers.DetrForObjectDetection">DetrForObjectDetection</a> with this configuration. Freeze the backbone to preserve DINOv3 features without updating weights. Load the <a href="/docs/transformers/main/en/model_doc/detr#transformers.DetrImageProcessor">DetrImageProcessor</a>.</p> <!> <p>Load the dataset and split it for training.</p> <!> <p>Augment the dataset. Rescale images to a maximum size, flip them, and apply affine transforms. Eliminate invalid bounding boxes and ensure annotations stay clean with <code>rebuild_objects</code>.</p> <!> <p>Build COCO-style annotations for the image processor.</p> <!> <p>Create batches in the data collator. Format annotations and pass them with transformed images to the image processor.</p> <!> <p>Initialize the <a href="/docs/transformers/main/en/main_classes/trainer#transformers.Trainer">Trainer</a> and set up <a href="/docs/transformers/main/en/main_classes/trainer#transformers.TrainingArguments">TrainingArguments</a> for model convergence. Pass datasets, data collator, arguments, and model to <code>Trainer</code> to start training.</p> <!> <p>Push the trainer and image processor to the Hub.</p> <!> <p>Test the model with an object detection pipeline.</p> <!> <p>Visualize the results.</p> <!> <p><img src="https://huggingface.co/datasets/huggingface/documentation-images/resolve/main/transformers/tasks/backbone_training_results.png" alt="Results"/></p> <!> <p></p>',1);function E(m,b){W(b,!1),k(()=>{new URLSearchParams(window.location.search).get("fw")}),d();var a=_();u("2wtdg3",j=>{var w=R();Z(w,"content",G),U(j,w)});var n=s(A(a),2);C(n,{containerStyle:"float: inline-end; margin-inline-start: 10px; display: inline-flex; position: relative; z-index: 10;"});var e=s(n,2);g(e,{title:"Training Vision Models using Backbone API",local:"training-vision-models-using-backbone-api",headingTag:"h1"});var M=s(e,14);l(M,{code:"cGlwJTIwaW5zdGFsbCUyMC1VcSUyMGFsYnVtZW50YXRpb25zJTIwdHJhY2tpbyUyMHRyYW5zZm9ybWVycyUyMGRhdGFzZXRz",highlighted:"pip install -Uq albumentations trackio transformers datasets",lang:"bash",wrap:!1});var t=s(M,4);l(t,{code:"ZnJvbSUyMHRyYW5zZm9ybWVycyUyMGltcG9ydCUyMERldHJDb25maWclMkMlMjBEZXRyRm9yT2JqZWN0RGV0ZWN0aW9uJTJDJTIwQXV0b0ltYWdlUHJvY2Vzc29yJTBBJTBBJTIzJTIwQ3JlYXRlJTIwYSUyMG1vZGVsJTIwd2l0aCUyMHJhbmRvbWx5JTIwaW5pdGlhbGl6ZWQlMjB3ZWlnaHRzJTBBYmFja2JvbmVfY29uZmlnJTIwJTNEJTIwQXV0b0NvbmZpZy5mcm9tX3ByZXRyYWluZWQoJTIyZmFjZWJvb2slMkZkaW5vdjMtY29udm5leHQtbGFyZ2UtcHJldHJhaW4tbHZkMTY4OW0lMjIpJTBBYmFja2JvbmUlMjAlM0QlMjBBdXRvQmFja2JvbmUuZnJvbV9wcmV0cmFpbmVkKCUyMmZhY2Vib29rJTJGZGlub3YzLWNvbnZuZXh0LWxhcmdlLXByZXRyYWluLWx2ZDE2ODltJTIyKSUwQSUwQWNvbmZpZyUyMCUzRCUyMERldHJDb25maWcoYmFja2JvbmVfY29uZmlnJTNEYmFja2JvbmVfY29uZmlnJTJDJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwbnVtX2xhYmVscyUzRDElMkMlMjBpZDJsYWJlbCUzRCU3QjAlM0ElMjAlMjJsaWNlbnNlX3BsYXRlJTIyJTdEJTJDJTIwbGFiZWwyaWQlM0QlN0IlMjJsaWNlbnNlX3BsYXRlJTIyJTNBJTIwMCU3RCklMEFtb2RlbCUyMCUzRCUyMERldHJGb3JPYmplY3REZXRlY3Rpb24oY29uZmlnKSUwQSUwQSUyMyUyMEFzc2lnbiUyMHByZXRyYWluZWQlMjBiYWNrYm9uZSUyMGNoZWNrcG9pbnQlMjBhbmQlMjBmcmVlemUlMjB0aGUlMjB3ZWlnaHRzJTBBbW9kZWwubW9kZWwuYmFja2JvbmUlMjAlM0QlMjBiYWNrYm9uZSUwQW1vZGVsLm1vZGVsLmZyZWV6ZV9iYWNrYm9uZSgpJTBBJTBBaW1hZ2VfcHJvY2Vzc29yJTIwJTNEJTIwQXV0b0ltYWdlUHJvY2Vzc29yLmZyb21fcHJldHJhaW5lZCglMjJmYWNlYm9vayUyRmRldHItcmVzbmV0LTUwJTIyKQ==",highlighted:`<span class="hljs-keyword">from</span> transformers <span class="hljs-keyword">import</span> DetrConfig, DetrForObjectDetection, AutoImageProcessor

<span class="hljs-comment"># Create a model with randomly initialized weights</span>
backbone_config = AutoConfig.from_pretrained(<span class="hljs-string">&quot;facebook/dinov3-convnext-large-pretrain-lvd1689m&quot;</span>)
backbone = AutoBackbone.from_pretrained(<span class="hljs-string">&quot;facebook/dinov3-convnext-large-pretrain-lvd1689m&quot;</span>)

config = DetrConfig(backbone_config=backbone_config,
                    num_labels=<span class="hljs-number">1</span>, id2label={<span class="hljs-number">0</span>: <span class="hljs-string">&quot;license_plate&quot;</span>}, label2id={<span class="hljs-string">&quot;license_plate&quot;</span>: <span class="hljs-number">0</span>})
model = DetrForObjectDetection(config)

<span class="hljs-comment"># Assign pretrained backbone checkpoint and freeze the weights</span>
model.model.backbone = backbone
model.model.freeze_backbone()

image_processor = AutoImageProcessor.from_pretrained(<span class="hljs-string">&quot;facebook/detr-resnet-50&quot;</span>)`,lang:"py",wrap:!1});var p=s(t,4);l(p,{code:"ZnJvbSUyMGRhdGFzZXRzJTIwaW1wb3J0JTIwbG9hZF9kYXRhc2V0JTBBZHMlMjAlM0QlMjBsb2FkX2RhdGFzZXQoJTIybWVydmUlMkZsaWNlbnNlLXBsYXRlcyUyMiklMEFkcyUyMCUzRCUyMGRzJTVCJTIydHJhaW4lMjIlNUQlMEElMEFkcyUyMCUzRCUyMGRzLnRyYWluX3Rlc3Rfc3BsaXQodGVzdF9zaXplJTNEMC4wNSklMEF0cmFpbl9kYXRhc2V0JTIwJTNEJTIwZHMlNUIlMjJ0cmFpbiUyMiU1RCUwQXZhbF9kYXRhc2V0JTIwJTNEJTIwZHMlNUIlMjJ0ZXN0JTIyJTVEJTBBbGVuKHRyYWluX2RhdGFzZXQpJTBBJTIzJTIwNTg2Nw==",highlighted:`<span class="hljs-keyword">from</span> datasets <span class="hljs-keyword">import</span> load_dataset
ds = load_dataset(<span class="hljs-string">&quot;merve/license-plates&quot;</span>)
ds = ds[<span class="hljs-string">&quot;train&quot;</span>]

ds = ds.train_test_split(test_size=<span class="hljs-number">0.05</span>)
train_dataset = ds[<span class="hljs-string">&quot;train&quot;</span>]
val_dataset = ds[<span class="hljs-string">&quot;test&quot;</span>]
<span class="hljs-built_in">len</span>(train_dataset)
<span class="hljs-comment"># 5867</span>`,lang:"py",wrap:!1});var J=s(p,4);l(J,{code:"aW1wb3J0JTIwYWxidW1lbnRhdGlvbnMlMjBhcyUyMEElMEFpbXBvcnQlMjBudW1weSUyMGFzJTIwbnAlMEFmcm9tJTIwUElMJTIwaW1wb3J0JTIwSW1hZ2UlMEElMEF0cmFpbl9hdWclMjAlM0QlMjBBLkNvbXBvc2UoJTBBJTIwJTIwJTIwJTIwJTVCJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwQS5Mb25nZXN0TWF4U2l6ZShtYXhfc2l6ZSUzRDEwMjQlMkMlMjBwJTNEMS4wKSUyQyUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMEEuSG9yaXpvbnRhbEZsaXAocCUzRDAuNSklMkMlMEElMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjBBLkFmZmluZShyb3RhdGUlM0QoLTUlMkMlMjA1KSUyQyUyMHNoZWFyJTNEKC01JTJDJTIwNSklMkMlMjB0cmFuc2xhdGVfcGVyY2VudCUzRCgwLjA1JTJDJTIwMC4wNSklMkMlMjBwJTNEMC41KSUyQyUwQSUyMCUyMCUyMCUyMCU1RCUyQyUwQSUyMCUyMCUyMCUyMGJib3hfcGFyYW1zJTNEQS5CYm94UGFyYW1zKGZvcm1hdCUzRCUyMmNvY28lMjIlMkMlMjBsYWJlbF9maWVsZHMlM0QlNUIlMjJjYXRlZ29yeV9pZCUyMiU1RCUyQyUyMG1pbl92aXNpYmlsaXR5JTNEMC4wKSUyQyUwQSklMEElMEFkZWYlMjB0cmFpbl90cmFuc2Zvcm0oYmF0Y2gpJTNBJTBBJTIwJTIwJTIwJTIwaW1nc19vdXQlMkMlMjBvYmpzX291dCUyMCUzRCUyMCU1QiU1RCUyQyUyMCU1QiU1RCUwQSUyMCUyMCUyMCUyMG9yaWdpbmFsX2ltZ3MlMkMlMjBvcmlnaW5hbF9vYmpzJTIwJTNEJTIwYmF0Y2glNUIlMjJpbWFnZSUyMiU1RCUyQyUyMGJhdGNoJTVCJTIyb2JqZWN0cyUyMiU1RCUwQSUwQSUyMCUyMCUyMCUyMGZvciUyMGklMkMlMjAoaW1nX3BpbCUyQyUyMG9ianMpJTIwaW4lMjBlbnVtZXJhdGUoemlwKG9yaWdpbmFsX2ltZ3MlMkMlMjBvcmlnaW5hbF9vYmpzKSklM0ElMEElMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjBpbWclMjAlM0QlMjBucC5hcnJheShpbWdfcGlsKSUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMGxhYmVscyUyMCUzRCUyMCU1QjAlNUQlMjAqJTIwbGVuKG9ianMlNUIlMjJiYm94JTIyJTVEKSUwQSUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMG91dCUyMCUzRCUyMHRyYWluX2F1ZyhpbWFnZSUzRGltZyUyQyUyMGJib3hlcyUzRGxpc3Qob2JqcyU1QiUyMmJib3glMjIlNUQpJTJDJTIwY2F0ZWdvcnlfaWQlM0RsYWJlbHMpJTBBJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwaWYlMjBsZW4ob3V0JTVCJTIyYmJveGVzJTIyJTVEKSUyMCUzRCUzRCUyMDAlM0ElMEElMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjBpbWdzX291dC5hcHBlbmQoaW1nX3BpbCklMjAlMjMlMjBpZiUyMG5vJTIwYm94ZXMlMjBsZWZ0JTIwYWZ0ZXIlMjBhdWdtZW50YXRpb24lMkMlMjB1c2UlMjBvcmlnaW5hbCUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMG9ianNfb3V0LmFwcGVuZChvYmpzKSUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMGNvbnRpbnVlJTBBJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwSCUyQyUyMFclMjAlM0QlMjBvdXQlNUIlMjJpbWFnZSUyMiU1RC5zaGFwZSU1QiUzQTIlNUQlMEElMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjBjbGFtcGVkJTIwJTNEJTIwJTVCJTVEJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwZm9yJTIwKHglMkMlMjB5JTJDJTIwdyUyQyUyMGgpJTIwaW4lMjBvdXQlNUIlMjJiYm94ZXMlMjIlNUQlM0ElMEElMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjB4JTIwJTNEJTIwbWF4KDAuMCUyQyUyMG1pbih4JTJDJTIwVyUyMC0lMjAxLjApKSUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMHklMjAlM0QlMjBtYXgoMC4wJTJDJTIwbWluKHklMkMlMjBIJTIwLSUyMDEuMCkpJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwdyUyMCUzRCUyMG1heCgxLjAlMkMlMjBtaW4odyUyQyUyMFclMjAtJTIweCkpJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwaCUyMCUzRCUyMG1heCgxLjAlMkMlMjBtaW4oaCUyQyUyMEglMjAtJTIweSkpJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwY2xhbXBlZC5hcHBlbmQoJTVCeCUyQyUyMHklMkMlMjB3JTJDJTIwaCU1RCklMEElMEElMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjBpbWdzX291dC5hcHBlbmQoSW1hZ2UuZnJvbWFycmF5KG91dCU1QiUyMmltYWdlJTIyJTVEKSklMEElMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjBvYmpzX291dC5hcHBlbmQocmVidWlsZF9vYmplY3RzKGNsYW1wZWQlMkMlMjBvdXQlNUIlMjJjYXRlZ29yeV9pZCUyMiU1RCkpJTBBJTBBJTIwJTIwJTIwJTIwYmF0Y2glNUIlMjJpbWFnZSUyMiU1RCUyMCUzRCUyMGltZ3Nfb3V0JTBBJTIwJTIwJTIwJTIwYmF0Y2glNUIlMjJvYmplY3RzJTIyJTVEJTIwJTNEJTIwb2Jqc19vdXQlMEElMjAlMjAlMjAlMjByZXR1cm4lMjBiYXRjaCUwQSUwQSUwQSUwQWRlZiUyMHJlYnVpbGRfb2JqZWN0cyhiYm94ZXMlMkMlMjBsYWJlbHMpJTNBJTBBJTIwJTIwJTIwJTIwYmJveGVzJTIwJTNEJTIwJTVCbGlzdChtYXAoZmxvYXQlMkMlMjBiKSklMjBmb3IlMjBiJTIwaW4lMjBiYm94ZXMlNUQlMEElMjAlMjAlMjAlMjBhcmVhcyUyMCUyMCUzRCUyMCU1QmZsb2F0KHcqaCklMjBmb3IlMjAoXyUyQyUyMF8lMkMlMjB3JTJDJTIwaCklMjBpbiUyMGJib3hlcyU1RCUwQSUyMCUyMCUyMCUyMGlkcyUyMCUyMCUyMCUyMCUzRCUyMGxpc3QocmFuZ2UobGVuKGJib3hlcykpKSUwQSUyMCUyMCUyMCUyMHJldHVybiUyMCU3QiUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMmlkJTIyJTNBJTIwaWRzJTJDJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIyYmJveCUyMiUzQSUyMGJib3hlcyUyQyUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMmNhdGVnb3J5X2lkJTIyJTNBJTIwbGlzdChtYXAoaW50JTJDJTIwbGFiZWxzKSklMkMlMEElMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjJhcmVhJTIyJTNBJTIwYXJlYXMlMkMlMEElMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjJpc2Nyb3dkJTIyJTNBJTIwJTVCMCU1RCpsZW4oYmJveGVzKSUyQyUwQSUyMCUyMCUyMCUyMCU3RCUwQSUwQXRyYWluX2RhdGFzZXQlMjAlM0QlMjB0cmFpbl9kYXRhc2V0LndpdGhfdHJhbnNmb3JtKHRyYWluX3RyYW5zZm9ybSk=",highlighted:`<span class="hljs-keyword">import</span> albumentations <span class="hljs-keyword">as</span> A
<span class="hljs-keyword">import</span> numpy <span class="hljs-keyword">as</span> np
<span class="hljs-keyword">from</span> PIL <span class="hljs-keyword">import</span> Image

train_aug = A.Compose(
    [
        A.LongestMaxSize(max_size=<span class="hljs-number">1024</span>, p=<span class="hljs-number">1.0</span>),
        A.HorizontalFlip(p=<span class="hljs-number">0.5</span>),
        A.Affine(rotate=(-<span class="hljs-number">5</span>, <span class="hljs-number">5</span>), shear=(-<span class="hljs-number">5</span>, <span class="hljs-number">5</span>), translate_percent=(<span class="hljs-number">0.05</span>, <span class="hljs-number">0.05</span>), p=<span class="hljs-number">0.5</span>),
    ],
    bbox_params=A.BboxParams(<span class="hljs-built_in">format</span>=<span class="hljs-string">&quot;coco&quot;</span>, label_fields=[<span class="hljs-string">&quot;category_id&quot;</span>], min_visibility=<span class="hljs-number">0.0</span>),
)

<span class="hljs-keyword">def</span> <span class="hljs-title function_">train_transform</span>(<span class="hljs-params">batch</span>):
    imgs_out, objs_out = [], []
    original_imgs, original_objs = batch[<span class="hljs-string">&quot;image&quot;</span>], batch[<span class="hljs-string">&quot;objects&quot;</span>]

    <span class="hljs-keyword">for</span> i, (img_pil, objs) <span class="hljs-keyword">in</span> <span class="hljs-built_in">enumerate</span>(<span class="hljs-built_in">zip</span>(original_imgs, original_objs)):
        img = np.array(img_pil)
        labels = [<span class="hljs-number">0</span>] * <span class="hljs-built_in">len</span>(objs[<span class="hljs-string">&quot;bbox&quot;</span>])

        out = train_aug(image=img, bboxes=<span class="hljs-built_in">list</span>(objs[<span class="hljs-string">&quot;bbox&quot;</span>]), category_id=labels)

        <span class="hljs-keyword">if</span> <span class="hljs-built_in">len</span>(out[<span class="hljs-string">&quot;bboxes&quot;</span>]) == <span class="hljs-number">0</span>:
            imgs_out.append(img_pil) <span class="hljs-comment"># if no boxes left after augmentation, use original</span>
            objs_out.append(objs)
            <span class="hljs-keyword">continue</span>

        H, W = out[<span class="hljs-string">&quot;image&quot;</span>].shape[:<span class="hljs-number">2</span>]
        clamped = []
        <span class="hljs-keyword">for</span> (x, y, w, h) <span class="hljs-keyword">in</span> out[<span class="hljs-string">&quot;bboxes&quot;</span>]:
            x = <span class="hljs-built_in">max</span>(<span class="hljs-number">0.0</span>, <span class="hljs-built_in">min</span>(x, W - <span class="hljs-number">1.0</span>))
            y = <span class="hljs-built_in">max</span>(<span class="hljs-number">0.0</span>, <span class="hljs-built_in">min</span>(y, H - <span class="hljs-number">1.0</span>))
            w = <span class="hljs-built_in">max</span>(<span class="hljs-number">1.0</span>, <span class="hljs-built_in">min</span>(w, W - x))
            h = <span class="hljs-built_in">max</span>(<span class="hljs-number">1.0</span>, <span class="hljs-built_in">min</span>(h, H - y))
            clamped.append([x, y, w, h])

        imgs_out.append(Image.fromarray(out[<span class="hljs-string">&quot;image&quot;</span>]))
        objs_out.append(rebuild_objects(clamped, out[<span class="hljs-string">&quot;category_id&quot;</span>]))

    batch[<span class="hljs-string">&quot;image&quot;</span>] = imgs_out
    batch[<span class="hljs-string">&quot;objects&quot;</span>] = objs_out
    <span class="hljs-keyword">return</span> batch



<span class="hljs-keyword">def</span> <span class="hljs-title function_">rebuild_objects</span>(<span class="hljs-params">bboxes, labels</span>):
    bboxes = [<span class="hljs-built_in">list</span>(<span class="hljs-built_in">map</span>(<span class="hljs-built_in">float</span>, b)) <span class="hljs-keyword">for</span> b <span class="hljs-keyword">in</span> bboxes]
    areas  = [<span class="hljs-built_in">float</span>(w*h) <span class="hljs-keyword">for</span> (_, _, w, h) <span class="hljs-keyword">in</span> bboxes]
    ids    = <span class="hljs-built_in">list</span>(<span class="hljs-built_in">range</span>(<span class="hljs-built_in">len</span>(bboxes)))
    <span class="hljs-keyword">return</span> {
        <span class="hljs-string">&quot;id&quot;</span>: ids,
        <span class="hljs-string">&quot;bbox&quot;</span>: bboxes,
        <span class="hljs-string">&quot;category_id&quot;</span>: <span class="hljs-built_in">list</span>(<span class="hljs-built_in">map</span>(<span class="hljs-built_in">int</span>, labels)),
        <span class="hljs-string">&quot;area&quot;</span>: areas,
        <span class="hljs-string">&quot;iscrowd&quot;</span>: [<span class="hljs-number">0</span>]*<span class="hljs-built_in">len</span>(bboxes),
    }

train_dataset = train_dataset.with_transform(train_transform)`,lang:"py",wrap:!1});var o=s(J,4);l(o,{code:"aW1wb3J0JTIwdG9yY2glMEElMEFkZWYlMjBmb3JtYXRfYW5ub3RhdGlvbnMoaW1hZ2UlMkMlMjBvYmplY3RzJTJDJTIwaW1hZ2VfaWQpJTNBJTBBJTIwJTIwJTIwJTIwbiUyMCUzRCUyMGxlbihvYmplY3RzJTVCJTIyaWQlMjIlNUQpJTBBJTIwJTIwJTIwJTIwYW5ucyUyMCUzRCUyMCU1QiU1RCUwQSUyMCUyMCUyMCUyMGlzY3Jvd2RfbGlzdCUyMCUzRCUyMG9iamVjdHMuZ2V0KCUyMmlzY3Jvd2QlMjIlMkMlMjAlNUIwJTVEJTIwKiUyMG4pJTBBJTIwJTIwJTIwJTIwYXJlYV9saXN0JTIwJTNEJTIwb2JqZWN0cy5nZXQoJTIyYXJlYSUyMiUyQyUyME5vbmUpJTBBJTBBJTIwJTIwJTIwJTIwZm9yJTIwaSUyMGluJTIwcmFuZ2UobiklM0ElMEElMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjB4JTJDJTIweSUyQyUyMHclMkMlMjBoJTIwJTNEJTIwb2JqZWN0cyU1QiUyMmJib3glMjIlNUQlNUJpJTVEJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwYXJlYSUyMCUzRCUyMGFyZWFfbGlzdCU1QmklNUQlMjBpZiUyMGFyZWFfbGlzdCUyMGlzJTIwbm90JTIwTm9uZSUyMGVsc2UlMjBmbG9hdCh3JTIwKiUyMGgpJTBBJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwYW5ucy5hcHBlbmQoJTdCJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIyaWQlMjIlM0ElMjBpbnQob2JqZWN0cyU1QiUyMmlkJTIyJTVEJTVCaSU1RCklMkMlMEElMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjJpc2Nyb3dkJTIyJTNBJTIwaW50KGlzY3Jvd2RfbGlzdCU1QmklNUQpJTJDJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIyYmJveCUyMiUzQSUyMCU1QmZsb2F0KHgpJTJDJTIwZmxvYXQoeSklMkMlMjBmbG9hdCh3KSUyQyUyMGZsb2F0KGgpJTVEJTJDJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIyY2F0ZWdvcnlfaWQlMjIlM0ElMjBpbnQob2JqZWN0cy5nZXQoJTIyY2F0ZWdvcnlfaWQlMjIlMkMlMjBvYmplY3RzLmdldCglMjJjYXRlZ29yeSUyMikpJTVCaSU1RCklMkMlMEElMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjJhcmVhJTIyJTNBJTIwZmxvYXQoYXJlYSklMkMlMEElMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlN0QpJTBBJTBBJTIwJTIwJTIwJTIwcmV0dXJuJTIwJTdCJTIyaW1hZ2VfaWQlMjIlM0ElMjBpbnQoaW1hZ2VfaWQpJTJDJTIwJTIyYW5ub3RhdGlvbnMlMjIlM0ElMjBhbm5zJTdE",highlighted:`<span class="hljs-keyword">import</span> torch

<span class="hljs-keyword">def</span> <span class="hljs-title function_">format_annotations</span>(<span class="hljs-params">image, objects, image_id</span>):
    n = <span class="hljs-built_in">len</span>(objects[<span class="hljs-string">&quot;id&quot;</span>])
    anns = []
    iscrowd_list = objects.get(<span class="hljs-string">&quot;iscrowd&quot;</span>, [<span class="hljs-number">0</span>] * n)
    area_list = objects.get(<span class="hljs-string">&quot;area&quot;</span>, <span class="hljs-literal">None</span>)

    <span class="hljs-keyword">for</span> i <span class="hljs-keyword">in</span> <span class="hljs-built_in">range</span>(n):
        x, y, w, h = objects[<span class="hljs-string">&quot;bbox&quot;</span>][i]
        area = area_list[i] <span class="hljs-keyword">if</span> area_list <span class="hljs-keyword">is</span> <span class="hljs-keyword">not</span> <span class="hljs-literal">None</span> <span class="hljs-keyword">else</span> <span class="hljs-built_in">float</span>(w * h)

        anns.append({
            <span class="hljs-string">&quot;id&quot;</span>: <span class="hljs-built_in">int</span>(objects[<span class="hljs-string">&quot;id&quot;</span>][i]),
            <span class="hljs-string">&quot;iscrowd&quot;</span>: <span class="hljs-built_in">int</span>(iscrowd_list[i]),
            <span class="hljs-string">&quot;bbox&quot;</span>: [<span class="hljs-built_in">float</span>(x), <span class="hljs-built_in">float</span>(y), <span class="hljs-built_in">float</span>(w), <span class="hljs-built_in">float</span>(h)],
            <span class="hljs-string">&quot;category_id&quot;</span>: <span class="hljs-built_in">int</span>(objects.get(<span class="hljs-string">&quot;category_id&quot;</span>, objects.get(<span class="hljs-string">&quot;category&quot;</span>))[i]),
            <span class="hljs-string">&quot;area&quot;</span>: <span class="hljs-built_in">float</span>(area),
        })

    <span class="hljs-keyword">return</span> {<span class="hljs-string">&quot;image_id&quot;</span>: <span class="hljs-built_in">int</span>(image_id), <span class="hljs-string">&quot;annotations&quot;</span>: anns}`,lang:"py",wrap:!1});var i=s(o,4);l(i,{code:"ZGVmJTIwY29sbGF0ZV9mbihleGFtcGxlcyklM0ElMEElMjAlMjAlMjAlMjBpbWFnZXMlMjAlM0QlMjAlNUJleGFtcGxlJTVCJTIyaW1hZ2UlMjIlNUQlMjBmb3IlMjBleGFtcGxlJTIwaW4lMjBleGFtcGxlcyU1RCUwQSUyMCUyMCUyMCUyMGFubl9iYXRjaCUyMCUzRCUyMCU1QmZvcm1hdF9hbm5vdGF0aW9ucyhleGFtcGxlJTVCJTIyaW1hZ2UlMjIlNUQlMkMlMjBleGFtcGxlJTVCJTIyb2JqZWN0cyUyMiU1RCUyQyUyMGV4YW1wbGUlNUIlMjJpbWFnZV9pZCUyMiU1RCklMjBmb3IlMjBleGFtcGxlJTIwaW4lMjBleGFtcGxlcyU1RCUwQSUwQSUyMCUyMCUyMCUyMGlucHV0cyUyMCUzRCUyMGltYWdlX3Byb2Nlc3NvcihpbWFnZXMlM0RpbWFnZXMlMkMlMjBhbm5vdGF0aW9ucyUzRGFubl9iYXRjaCUyQyUyMHJldHVybl90ZW5zb3JzJTNEJTIycHQlMjIpJTBBJTIwJTIwJTIwJTIwcmV0dXJuJTIwaW5wdXRz",highlighted:`<span class="hljs-keyword">def</span> <span class="hljs-title function_">collate_fn</span>(<span class="hljs-params">examples</span>):
    images = [example[<span class="hljs-string">&quot;image&quot;</span>] <span class="hljs-keyword">for</span> example <span class="hljs-keyword">in</span> examples]
    ann_batch = [format_annotations(example[<span class="hljs-string">&quot;image&quot;</span>], example[<span class="hljs-string">&quot;objects&quot;</span>], example[<span class="hljs-string">&quot;image_id&quot;</span>]) <span class="hljs-keyword">for</span> example <span class="hljs-keyword">in</span> examples]

    inputs = image_processor(images=images, annotations=ann_batch, return_tensors=<span class="hljs-string">&quot;pt&quot;</span>)
    <span class="hljs-keyword">return</span> inputs`,lang:"py",wrap:!1});var y=s(i,4);l(y,{code:"ZnJvbSUyMHRyYW5zZm9ybWVycyUyMGltcG9ydCUyMFRyYWluZXIlMkMlMjBUcmFpbmluZ0FyZ3VtZW50cyUwQSUwQXRyYWluaW5nX2FyZ3MlMjAlM0QlMjBUcmFpbmluZ0FyZ3VtZW50cyglMEElMjAlMjAlMjAlMjBvdXRwdXRfZGlyJTNEJTIyLiUyRmxpY2Vuc2UtcGxhdGUtZGV0ci1kaW5vdjMlMjIlMkMlMEElMjAlMjAlMjAlMjBwZXJfZGV2aWNlX3RyYWluX2JhdGNoX3NpemUlM0Q0JTJDJTBBJTIwJTIwJTIwJTIwcGVyX2RldmljZV9ldmFsX2JhdGNoX3NpemUlM0Q0JTJDJTBBJTIwJTIwJTIwJTIwbnVtX3RyYWluX2Vwb2NocyUzRDglMkMlMEElMjAlMjAlMjAlMjBsZWFybmluZ19yYXRlJTNEMWUtNSUyQyUwQSUyMCUyMCUyMCUyMHdlaWdodF9kZWNheSUzRDFlLTQlMkMlMEElMjAlMjAlMjAlMjB3YXJtdXBfc3RlcHMlM0Q1MDAlMkMlMEElMjAlMjAlMjAlMjBldmFsX3N0cmF0ZWd5JTNEJTIyc3RlcHMlMjIlMkMlMEElMjAlMjAlMjAlMjBldmFsX3N0ZXBzJTNENTAwJTJDJTBBJTIwJTIwJTIwJTIwc2F2ZV90b3RhbF9saW1pdCUzRDIlMkMlMEElMjAlMjAlMjAlMjBkYXRhbG9hZGVyX3Bpbl9tZW1vcnklM0RGYWxzZSUyQyUwQSUyMCUyMCUyMCUyMGZwMTYlM0RUcnVlJTJDJTBBJTIwJTIwJTIwJTIwcmVwb3J0X3RvJTNEJTIydHJhY2tpbyUyMiUyQyUwQSUyMCUyMCUyMCUyMGxvYWRfYmVzdF9tb2RlbF9hdF9lbmQlM0RUcnVlJTJDJTBBJTIwJTIwJTIwJTIwcmVtb3ZlX3VudXNlZF9jb2x1bW5zJTNERmFsc2UlMkMlMEElMjAlMjAlMjAlMjBwdXNoX3RvX2h1YiUzRFRydWUlMkMlMEEpJTBBJTBBdHJhaW5lciUyMCUzRCUyMFRyYWluZXIoJTBBJTIwJTIwJTIwJTIwbW9kZWwlM0Rtb2RlbCUyQyUwQSUyMCUyMCUyMCUyMGFyZ3MlM0R0cmFpbmluZ19hcmdzJTJDJTBBJTIwJTIwJTIwJTIwdHJhaW5fZGF0YXNldCUzRHRyYWluX2RhdGFzZXQlMkMlMEElMjAlMjAlMjAlMjBldmFsX2RhdGFzZXQlM0R2YWxfZGF0YXNldCUyQyUwQSUyMCUyMCUyMCUyMGRhdGFfY29sbGF0b3IlM0Rjb2xsYXRlX2ZuJTJDJTBBKSUwQSUwQXRyYWluZXIudHJhaW4oKQ==",highlighted:`<span class="hljs-keyword">from</span> transformers <span class="hljs-keyword">import</span> Trainer, TrainingArguments

training_args = TrainingArguments(
    output_dir=<span class="hljs-string">&quot;./license-plate-detr-dinov3&quot;</span>,
    per_device_train_batch_size=<span class="hljs-number">4</span>,
    per_device_eval_batch_size=<span class="hljs-number">4</span>,
    num_train_epochs=<span class="hljs-number">8</span>,
    learning_rate=<span class="hljs-number">1e-5</span>,
    weight_decay=<span class="hljs-number">1e-4</span>,
    warmup_steps=<span class="hljs-number">500</span>,
    eval_strategy=<span class="hljs-string">&quot;steps&quot;</span>,
    eval_steps=<span class="hljs-number">500</span>,
    save_total_limit=<span class="hljs-number">2</span>,
    dataloader_pin_memory=<span class="hljs-literal">False</span>,
    fp16=<span class="hljs-literal">True</span>,
    report_to=<span class="hljs-string">&quot;trackio&quot;</span>,
    load_best_model_at_end=<span class="hljs-literal">True</span>,
    remove_unused_columns=<span class="hljs-literal">False</span>,
    push_to_hub=<span class="hljs-literal">True</span>,
)

trainer = Trainer(
    model=model,
    args=training_args,
    train_dataset=train_dataset,
    eval_dataset=val_dataset,
    data_collator=collate_fn,
)

trainer.train()`,lang:"py",wrap:!1});var c=s(y,4);l(c,{code:"dHJhaW5lci5wdXNoX3RvX2h1YigpJTBBaW1hZ2VfcHJvY2Vzc29yLnB1c2hfdG9faHViKCUyMm1lcnZlJTJGbGljZW5zZS1wbGF0ZS1kZXRyLWRpbm92MyUyMik=",highlighted:`trainer.push_to_hub()
image_processor.push_to_hub(<span class="hljs-string">&quot;merve/license-plate-detr-dinov3&quot;</span>)`,lang:"py",wrap:!1});var r=s(c,4);l(r,{code:"ZnJvbSUyMHRyYW5zZm9ybWVycyUyMGltcG9ydCUyMHBpcGVsaW5lJTBBJTBBb2JqX2RldGVjdG9yJTIwJTNEJTIwcGlwZWxpbmUoJTBBJTIwJTIwJTIwJTIwJTIyb2JqZWN0LWRldGVjdGlvbiUyMiUyQyUyMG1vZGVsJTNEJTIybWVydmUlMkZsaWNlbnNlLXBsYXRlLWRldHItZGlub3YzJTIyJTBBKSUwQXJlc3VsdHMlMjAlM0QlMjBvYmpfZGV0ZWN0b3IoJTIyaHR0cHMlM0ElMkYlMkZodWdnaW5nZmFjZS5jbyUyRmRhdGFzZXRzJTJGbWVydmUlMkZ2bG1fdGVzdF9pbWFnZXMlMkZyZXNvbHZlJTJGbWFpbiUyRmxpY2Vuc2UtcGxhdGVzLmpwZyUyMiUyQyUyMHRocmVzaG9sZCUzRDAuMDUpJTBBcHJpbnQocmVzdWx0cyk=",highlighted:`<span class="hljs-keyword">from</span> transformers <span class="hljs-keyword">import</span> pipeline

obj_detector = pipeline(
    <span class="hljs-string">&quot;object-detection&quot;</span>, model=<span class="hljs-string">&quot;merve/license-plate-detr-dinov3&quot;</span>
)
results = obj_detector(<span class="hljs-string">&quot;https://huggingface.co/datasets/merve/vlm_test_images/resolve/main/license-plates.jpg&quot;</span>, threshold=<span class="hljs-number">0.05</span>)
<span class="hljs-built_in">print</span>(results)`,lang:"py",wrap:!1});var T=s(r,4);l(T,{code:"ZnJvbSUyMFBJTCUyMGltcG9ydCUyMEltYWdlJTJDJTIwSW1hZ2VEcmF3JTBBaW1wb3J0JTIwbnVtcHklMjBhcyUyMG5wJTBBaW1wb3J0JTIwcmVxdWVzdHMlMEElMEElMEFkZWYlMjBwbG90X3Jlc3VsdHMoaW1hZ2UlMkMlMjByZXN1bHRzJTJDJTIwdGhyZXNob2xkKSUzQSUwQSUyMCUyMCUyMCUyMGltYWdlJTIwJTNEJTIwSW1hZ2UuZnJvbWFycmF5KG5wLnVpbnQ4KGltYWdlKSklMEElMjAlMjAlMjAlMjBkcmF3JTIwJTNEJTIwSW1hZ2VEcmF3LkRyYXcoaW1hZ2UpJTBBJTIwJTIwJTIwJTIwd2lkdGglMkMlMjBoZWlnaHQlMjAlM0QlMjBpbWFnZS5zaXplJTBBJTBBJTIwJTIwJTIwJTIwZm9yJTIwcmVzdWx0JTIwaW4lMjByZXN1bHRzJTNBJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwc2NvcmUlMjAlM0QlMjByZXN1bHQlNUIlMjJzY29yZSUyMiU1RCUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMGxhYmVsJTIwJTNEJTIwcmVzdWx0JTVCJTIybGFiZWwlMjIlNUQlMEElMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjBib3glMjAlM0QlMjBsaXN0KHJlc3VsdCU1QiUyMmJveCUyMiU1RC52YWx1ZXMoKSklMEElMEElMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjBpZiUyMHNjb3JlJTIwJTNFJTIwdGhyZXNob2xkJTNBJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIweDElMkMlMjB5MSUyQyUyMHgyJTJDJTIweTIlMjAlM0QlMjB0dXBsZShib3gpJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwZHJhdy5yZWN0YW5nbGUoKHgxJTJDJTIweTElMkMlMjB4MiUyQyUyMHkyKSUyQyUyMG91dGxpbmUlM0QlMjJyZWQlMjIpJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwZHJhdy50ZXh0KCh4MSUyMCUyQiUyMDUlMkMlMjB5MSUyMCUyQiUyMDEwKSUyQyUyMGYlMjIlN0JzY29yZSUzQS4yZiU3RCUyMiUyQyUyMGZpbGwlM0QlMjJncmVlbiUyMiUyMGlmJTIwc2NvcmUlMjAlM0UlMjAwLjclMjBlbHNlJTIwJTIycmVkJTIyKSUwQSUwQSUyMCUyMCUyMCUyMHJldHVybiUyMGltYWdlJTBBJTBBaW1hZ2UlMjAlM0QlMjBJbWFnZS5vcGVuKHJlcXVlc3RzLmdldCglMjJodHRwcyUzQSUyRiUyRmh1Z2dpbmdmYWNlLmNvJTJGZGF0YXNldHMlMkZtZXJ2ZSUyRnZsbV90ZXN0X2ltYWdlcyUyRnJlc29sdmUlMkZtYWluJTJGbGljZW5zZS1wbGF0ZXMuanBnJTIyJTJDJTIwc3RyZWFtJTNEVHJ1ZSkucmF3KSUwQXBsb3RfcmVzdWx0cyhpbWFnZSUyQyUyMHJlc3VsdHMlMkMlMjB0aHJlc2hvbGQlM0QwLjA1KQ==",highlighted:`<span class="hljs-keyword">from</span> PIL <span class="hljs-keyword">import</span> Image, ImageDraw
<span class="hljs-keyword">import</span> numpy <span class="hljs-keyword">as</span> np
<span class="hljs-keyword">import</span> requests


<span class="hljs-keyword">def</span> <span class="hljs-title function_">plot_results</span>(<span class="hljs-params">image, results, threshold</span>):
    image = Image.fromarray(np.uint8(image))
    draw = ImageDraw.Draw(image)
    width, height = image.size

    <span class="hljs-keyword">for</span> result <span class="hljs-keyword">in</span> results:
        score = result[<span class="hljs-string">&quot;score&quot;</span>]
        label = result[<span class="hljs-string">&quot;label&quot;</span>]
        box = <span class="hljs-built_in">list</span>(result[<span class="hljs-string">&quot;box&quot;</span>].values())

        <span class="hljs-keyword">if</span> score &gt; threshold:
            x1, y1, x2, y2 = <span class="hljs-built_in">tuple</span>(box)
            draw.rectangle((x1, y1, x2, y2), outline=<span class="hljs-string">&quot;red&quot;</span>)
            draw.text((x1 + <span class="hljs-number">5</span>, y1 + <span class="hljs-number">10</span>), <span class="hljs-string">f&quot;<span class="hljs-subst">{score:<span class="hljs-number">.2</span>f}</span>&quot;</span>, fill=<span class="hljs-string">&quot;green&quot;</span> <span class="hljs-keyword">if</span> score &gt; <span class="hljs-number">0.7</span> <span class="hljs-keyword">else</span> <span class="hljs-string">&quot;red&quot;</span>)

    <span class="hljs-keyword">return</span> image

image = Image.<span class="hljs-built_in">open</span>(requests.get(<span class="hljs-string">&quot;https://huggingface.co/datasets/merve/vlm_test_images/resolve/main/license-plates.jpg&quot;</span>, stream=<span class="hljs-literal">True</span>).raw)
plot_results(image, results, threshold=<span class="hljs-number">0.05</span>)`,lang:"py",wrap:!1});var I=s(T,4);B(I,{source:"https://github.com/huggingface/transformers/blob/main/docs/source/en/tasks/training_vision_backbone.md"}),Q(2),U(m,a),f()}export{E as component};
