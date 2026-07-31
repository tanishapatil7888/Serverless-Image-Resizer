import boto3
import os
from PIL import Image
import io

# Create S3 client
s3 = boto3.client("s3")

# Destination bucket name
DESTINATION_BUCKET = "resized-images-tanisha"


def lambda_handler(event, context):

    # Get source bucket name
    source_bucket = event['Records'][0]['s3']['bucket']['name']

    # Get uploaded file name
    file_name = event['Records'][0]['s3']['object']['key']

    print(f"Uploaded Image: {file_name}")

    # Download image from S3
    response = s3.get_object(
        Bucket=source_bucket,
        Key=file_name
    )

    # Read image data
    image_content = response['Body'].read()

    # Open image using Pillow
    image = Image.open(io.BytesIO(image_content))

    # Resize image
    image = image.resize((200, 200))

    # Save resized image in memory
    buffer = io.BytesIO()
    image.save(buffer, format=image.format)
    buffer.seek(0)

    # Upload resized image
    s3.put_object(
        Bucket=DESTINATION_BUCKET,
        Key=file_name,
        Body=buffer,
        ContentType=response['ContentType']
    )

    print("Image Resized Successfully")

    return {
        "statusCode": 200,
        "body": "Success"
    }